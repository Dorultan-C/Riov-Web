/**
 * Plain node checks for the public recipe preview.
 * Run from novanutri-nextjs: node scripts/check-recipe-share.mjs
 */
import { isSharedRecipeId, mapVerifiedRecipePreview } from "../lib/recipeShare.ts";

let failed = 0;
let passed = 0;

function check(name, condition) {
  if (!condition) {
    failed += 1;
    console.error(`FAIL ${name}`);
    return;
  }
  passed += 1;
}

check("short id is valid", isSharedRecipeId("a") === true);
check("mixed id is valid", isSharedRecipeId("Ab_c-12") === true);
check("64 characters are valid", isSharedRecipeId("a".repeat(64)) === true);
check("65 characters are rejected", isSharedRecipeId("a".repeat(65)) === false);
check("empty id is rejected", isSharedRecipeId("") === false);
check("slash is rejected", isSharedRecipeId("a/b") === false);
check("dot is rejected", isSharedRecipeId("a.b") === false);
check("space is rejected", isSharedRecipeId("a b") === false);
check("newline is rejected", isSharedRecipeId("abc\n") === false);
check("non-string is rejected", isSharedRecipeId(undefined) === false && isSharedRecipeId(12) === false);

const privateBits = {
  authorId: "user-1",
  sourceUrl: "https://secret.example/recipe",
  audience: "baby",
  status: "verified",
};

const verified = {
  ...privateBits,
  name: "Soup",
  description: "A bowl of soup",
  image: { url: "https://cdn.example/soup.jpg", path: "recipes/soup.jpg" },
  baseServings: 4,
  prepTimeMinutes: 30,
  estimatedCost: 12.5,
  ingredients: [
    {
      ingredientId: "ing-1",
      name: "Onion",
      quantity: 1,
      unit: "ea",
      cost: 0.4,
      allergens: ["Sulphites"],
    },
  ],
  instructions: [
    { stepNumber: 1, title: "Chop", text: "Chop the onion", description: "fallback" },
    { stepNumber: 2, title: "Cook", text: "Cook it" },
    { stepNumber: 3, title: "Serve", text: "Serve it" },
    { stepNumber: 4, title: "Hidden", text: "Not on the preview" },
  ],
};

const preview = mapVerifiedRecipePreview(verified, "abc", "en");
const serialized = JSON.stringify(preview);

check("verified recipe maps", preview?.name === "Soup" && preview.estimatedCostEur === 12.5);
check("baby audience does not block a verified recipe", preview?.lang === "en");
check(
  "private fields are not copied",
  preview !== null &&
    !("authorId" in preview) &&
    !("sourceUrl" in preview) &&
    !("status" in preview) &&
    !("audience" in preview) &&
    !serialized.includes("user-1") &&
    !serialized.includes("secret.example") &&
    !serialized.includes("ing-1") &&
    !serialized.includes("Sulphites") &&
    !serialized.includes("recipes/soup.jpg"),
);
check("only the first three steps are kept", preview?.firstSteps.length === 3 && !serialized.includes("Hidden"));
check(
  "ingredient keeps quantity, unit and name",
  JSON.stringify(Object.keys(preview.ingredients[0]).sort()) === JSON.stringify(["name", "quantity", "unit"]),
);
check("image url is the public https url", preview?.imageUrl === "https://cdn.example/soup.jpg");

for (const status of ["draft", "pending", "rejected", "archived", "processing", "Verified", ""]) {
  check(
    `${status || "empty"} status is not public`,
    mapVerifiedRecipePreview({ ...verified, status }, "abc", "en") === null,
  );
}
check("missing status is not public", mapVerifiedRecipePreview({ ...verified, status: undefined }, "abc", "en") === null);
check("invalid id does not map", mapVerifiedRecipePreview(verified, "../secret", "en") === null);
check("zero cost is omitted", mapVerifiedRecipePreview({ ...verified, estimatedCost: 0 }, "abc", "en")?.estimatedCostEur === undefined);

const restVerified = {
  name: "projects/p/databases/(default)/documents/recipes/abc",
  fields: {
    status: { stringValue: "verified" },
    name: { stringValue: "Paella" },
    description: { stringValue: "Rice" },
    authorId: { stringValue: "uid-9" },
    sourceUrl: { stringValue: "https://hidden.example/paella" },
    baseServings: { integerValue: "2" },
    prepMinutes: { integerValue: "10" },
    cookMinutes: { integerValue: "20" },
    passiveMinutes: { integerValue: "5" },
    estimatedCost: { doubleValue: 0 },
    image: { mapValue: { fields: { url: { stringValue: "http://cdn.example/p.jpg" } } } },
    ingredients: {
      arrayValue: {
        values: [
          {
            mapValue: {
              fields: {
                name: { stringValue: "Rice" },
                quantity: { integerValue: "200" },
                unit: { stringValue: "g" },
                ingredientId: { stringValue: "rice-id" },
              },
            },
          },
        ],
      },
    },
    instructions: { arrayValue: { values: [] } },
    translations: {
      mapValue: {
        fields: {
          es: { mapValue: { fields: { name: { stringValue: "Paella ES" }, description: { stringValue: "Arroz" } } } },
          de: { mapValue: { fields: { name: { stringValue: "Paella DE" } } } },
        },
      },
    },
  },
};

const restPreview = mapVerifiedRecipePreview(restVerified, "abc", "en");
check("verified REST document maps", restPreview?.name === "Paella" && restPreview.baseServings === 2);
check("REST time is prep plus cook plus passive", restPreview?.timeMinutes === 35);
check("REST cost of 0 is omitted", restPreview?.estimatedCostEur === undefined);
check("non-https image is dropped", restPreview?.imageUrl === undefined);
check("REST private values are absent", !JSON.stringify(restPreview).includes("uid-9") && !JSON.stringify(restPreview).includes("rice-id"));
check(
  "app language uses the translation",
  mapVerifiedRecipePreview(restVerified, "abc", "es")?.name === "Paella ES",
);
check(
  "other site languages stay on the English recipe text",
  mapVerifiedRecipePreview(restVerified, "abc", "de")?.name === "Paella",
);

const restDraft = {
  ...restVerified,
  fields: { ...restVerified.fields, status: { stringValue: "draft" } },
};
check("draft REST document is not public", mapVerifiedRecipePreview(restDraft, "abc", "en") === null);

if (failed > 0) {
  console.error(`recipe share checks: ${passed} passed, ${failed} failed`);
  process.exit(1);
}
console.log(`recipe share checks: ${passed} passed`);
