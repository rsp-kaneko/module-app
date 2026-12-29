import { useCallback, useState } from "react";
import { User } from "./useUser";
import { useRootContext } from "../contexts/RootContext";
import { api } from "../api";

export type Bike = {
    id: number;
    user: User;
    makerName: string;
    modelName: string;
    price: number;
    purchaseDate: string;
    specJson: string;
    deleteFlg: number;
    createdAt: string;
    updatedAt: string;
};

export type BikeData = {
    id?: number;
    userId?: number;
    makerName?: string;
    modelName?: string;
    price?: number;
    purchaseDate?: string;
    specJson?: string;
};

const useBike = () => {
    const REQUEST_URI = "/api/bikes";
    const {SET_ALERT, SET_REFRESH} = useRootContext();
    const [loading, setLoading] = useState(false);
    const [bikes, setBikes] = useState<Bike[]>([]);
    const [data, setData] = useState<BikeData>({
        id: 0,
        userId: 0,
        makerName: "",
        modelName: "",
        price: 0,
        purchaseDate: "",
        specJson: ""
    });

    // エラー内容をコンソールに出力し、画面にはメッセージを通知
    const handleError = (error: unknown, message: string) => {
        console.error(error);
        SET_ALERT({action: true, type: "error", message});
    };

    // ユーザーの全バイクデータ取得
    const getUserBikes = useCallback(() => {
        setLoading(true);
        api.get(REQUEST_URI+"/getUserBikes")
            .then((response) => {
                const {status, error, bikes} = response.data;
                if (status === 200) {
                    setBikes(bikes);
                } else {
                    handleError(error, "データの取得に失敗しました");
                }
            })
            .catch((error) => handleError(error, "データの取得に失敗しました"))
            .finally(() => setLoading(false));
    }, []);

    // バイクデータ登録
    const createBike = useCallback((data: BikeData) => {
        setLoading(true);
        api.post(REQUEST_URI+"/createBike", data)
            .then((response) => {
                const {status, error} = response.data;
                if (status === 200) {
                    SET_REFRESH((prev) => prev + 1);
                    SET_ALERT({action: true, type: "success", message: "データを追加しました"});
                } else {
                    handleError(error, "データの追加に失敗しました");
                }
            })
            .catch((error) => handleError(error, "データの追加に失敗しました"))
            .finally(() => setLoading(false));
    }, []);

    // バイクデータ更新
    const updateBike = useCallback((data: BikeData) => {
        setLoading(true);
        api.put(REQUEST_URI+`/${data.id}/updateBike`, data)
            .then((response) => {
                const {status, error} = response.data;
                if (status === 200) {
                    SET_REFRESH((prev) => prev + 1);
                    SET_ALERT({action: true, type: "success", message: "データを更新しました"});
                } else {
                    handleError(error, "データの更新に失敗しました");
                }
            })
            .catch((error) => handleError(error, "データの更新に失敗しました"))
            .finally(() => setLoading(false));
    }, []);

    // バイクデータ削除
    const deleteBike = useCallback((id: number) => {
        setLoading(true);
        api.delete(REQUEST_URI+`/${id}/deleteBike`)
            .then((response) => {
                const {status, error} = response.data;
                if (status === 200) {
                    SET_REFRESH((prev) => prev + 1);
                    SET_ALERT({action: true, type: "success", message: "データを削除しました"});
                } else {
                    handleError(error, "データの削除に失敗しました");
                }
            })
            .catch((error) => handleError(error, "データの削除に失敗しました"))
            .finally(() => setLoading(false));
    }, []);


    return {
        loading,
        bikes,
        data,
        setData,
        getUserBikes,
        createBike,
        updateBike,
        deleteBike
    };
};

export default useBike;