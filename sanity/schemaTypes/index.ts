import type { SchemaTypeDefinition } from "sanity";
import { customerType } from "./customerType";
import { orderType } from "./orderType";
import { productType } from "./productType"; 
import { categoryType } from "./categoryType";
import { cartType } from  "./cartType";
import { reviewType } from "./reviewType";




export const schema: { types: SchemaTypeDefinition[] } = {
  types: [categoryType, customerType, productType, reviewType, cartType, orderType],
};
