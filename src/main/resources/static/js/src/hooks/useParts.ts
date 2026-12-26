import { useCallback, useState } from "react";
import { User } from "./useUser";
import { api } from "../api";
import { Bike } from "./useBike";

export type PartsCategory = {
    id: number;
    categoryName: string;
    categoryType: string;
};

export type PartsItem = {
    id: number;
    partsCategory: PartsCategory;
    user: User;
    bike: Bike;
    partsName: string;
    price: number;
    changedAt: string;
    deleteFlg: number;
    createdAt: string;
    updatedAt: string;
};

const useParts = () => {
    const REQUEST_URI = "/api/parts";
    const [partsCategories, setPartsCategories] = useState<PartsCategory[]>([]);

    // 全パーツカテゴリー取得
    const getPartsCategories = useCallback(async () => {
        api.get(REQUEST_URI+"/getCategories")
            .then((response) => {
                const {status, error, partsCategories} = response.data;
                if (status === 200) {
                    setPartsCategories(partsCategories);
                } else {
                    console.error(error);
                }
            })
            .catch((error) => console.error(error));
    }, [])


    return {
        partsCategories,
        getPartsCategories
    }
};

export default useParts;