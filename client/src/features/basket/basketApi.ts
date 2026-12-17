
import { baseApi } from "../../app/api/baseApi";
import { BasketItem, type Basket } from "../../app/models/Basket";
import type { Product } from "../../app/models/Products";

function isBasketItem(
    product: Product | BasketItem
): product is BasketItem {
    return (product as BasketItem).quantity !== undefined;
}

export const basketApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({

        // Fetch basket
        fetchBasket: builder.query<Basket, void>({
            query: () => "basket",
            providesTags: ["Basket"],
        }),

        // Add basket item
        addBasketItem: builder.mutation<
            Basket,
            { product: Product | BasketItem; quantity: number }
        >({
            query: ({ product, quantity }) => {
                const productId = isBasketItem(product)
                    ? product.productId
                    : product.id;

                return {
                    url: `basket?productId=${productId}&quantity=${quantity}`,
                    method: "POST",
                };
            },

            async onQueryStarted(
                { product, quantity },
                { dispatch, queryFulfilled }
            ) {
                const patchResult = dispatch(
                    basketApi.util.updateQueryData(
                        "fetchBasket",
                        undefined,
                        (draft) => {
                            if (!draft?.items) return;

                            const productId = isBasketItem(product)
                                ? product.productId
                                : product.id;

                            const existingItem = draft.items.find(
                                (item) => item.productId === productId
                            );

                            if (existingItem) {
                                existingItem.quantity += quantity;
                            } else {
                                draft.items.push(
                                    isBasketItem(product)
                                        ? product
                                        : new BasketItem(product, quantity)
                                );
                            }
                        }
                    )
                );

                try {
                    await queryFulfilled;

                    // Refresh basket after successful API request
                    dispatch(
                        basketApi.util.invalidateTags(["Basket"])
                    );

                } catch (error) {
                    console.log(error);
                    patchResult.undo();
                }
            },
        }),

        // Remove basket item
        removeBasketItem: builder.mutation<
            void,
            { productId: number; quantity: number }
        >({
            query: ({ productId, quantity }) => ({
                url: `basket?productId=${productId}&quantity=${quantity}`,
                method: "DELETE",
            }),

            async onQueryStarted(
                { productId, quantity },
                { dispatch, queryFulfilled }
            ) {
                const patchResult = dispatch(
                    basketApi.util.updateQueryData(
                        "fetchBasket",
                        undefined,
                        (draft) => {
                            if (!draft?.items) return;

                            const itemIndex = draft.items.findIndex(
                                (item) => item.productId === productId
                            );

                            if (itemIndex >= 0) {
                                draft.items[itemIndex].quantity -= quantity;

                                if (draft.items[itemIndex].quantity <= 0) {
                                    draft.items.splice(itemIndex, 1);
                                }
                            }
                        }
                    )
                );

                try {
                    await queryFulfilled;

                    dispatch(
                        basketApi.util.invalidateTags(["Basket"])
                    );

                } catch (error) {
                    console.log(error);
                    patchResult.undo();
                }
            },
        }),

    }),
});

export const {
    useFetchBasketQuery,
    useAddBasketItemMutation,
    useRemoveBasketItemMutation,
} = basketApi;
