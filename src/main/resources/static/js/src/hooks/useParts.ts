import { useCallback, useState } from "react";
import { User } from "./useUser";
import { api } from "../api";
import { Bike } from "./useBike";
import { useRootContext } from "../contexts/RootContext";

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
    durability: number;
    deleteFlg: number;
    createdAt: string;
    updatedAt: string;
};

export type PartsItemData = {
    id?: number;
    partsCategoryId?: number;
    bikeId?: number;
    partsName?: string;
    price?: number;
    changedAt?: string;
    durability?: number;
};

const useParts = () => {
    const REQUEST_URI = "/api/parts";
    const {SET_ALERT} = useRootContext();
    const [loading, setLoading] = useState(false);
    const [partsCategories, setPartsCategories] = useState<PartsCategory[]>([]);
    const [partsItems, setPartsItems] = useState<PartsItem[]>([]);
    const [data, setData] = useState<PartsItemData>({
        id: 0,
        partsCategoryId: 0,
        bikeId: 0,
        partsName: "",
        price: 0,
        changedAt: "",
        durability: 0
    });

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
    }, []);

    // バイクの全パーツデータを取得
    const getBikeParts = useCallback((bikeId: number) => {
        setLoading(true);
        api.post(REQUEST_URI+"/getBikeParts", {bikeId})
            .then((response) => {
                const {status, error, parts} = response.data;
                if (status === 200) {
                    setPartsItems(parts);
                } else {
                    console.error(error);
                }
            })
            .catch((error) => console.error(error))
            .finally(() => setLoading(false));
    }, []);

    // パーツデータを登録
    const createParts = useCallback((data: PartsItemData) => {
        setLoading(true);
        api.post(REQUEST_URI+"/createParts", data)
            .then((response) => {
                const {status, error} = response.data;
                if (status === 200) {
                    SET_ALERT({action: true, type: "success", message: "データを追加しました"});
                } else {
                    console.error(error);
                }
            })
            .catch((error) => console.error(error))
            .finally(() => setLoading(false));
    }, []);

    // パーツデータを更新
    const updateParts = useCallback((data: PartsItemData) => {
        setLoading(true);
        api.put(REQUEST_URI+`/${data.id}/updateParts`, data)
            .then((response) => {
                const {status, error} = response.data;
                if (status === 200) {
                    SET_ALERT({action: true, type: "success", message: "データを更新しました"});
                } else {
                    console.error(error);
                }
            })
            .catch((error) => console.error(error))
            .finally(() => setLoading(false));
    }, []);

    // パーツデータを削除
    const deleteParts = useCallback((id: number) => {
        setLoading(true);
        api.delete(REQUEST_URI+`/${id}/deleteParts`)
            .then((response) => {
                const {status, error} = response.data;
                if (status === 200) {
                    SET_ALERT({action: true, type: "success", message: "データを削除しました"});
                } else {
                    console.error(error);
                }
            })
            .catch((error) => console.error(error))
            .finally(() => setLoading(false));
    }, []);


    return {
        loading,
        partsCategories,
        getPartsCategories,
        partsItems,
        data,
        setData,
        getBikeParts,
        createParts,
        updateParts,
        deleteParts
    }
};

export default useParts;