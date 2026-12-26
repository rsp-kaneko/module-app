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
    const {SET_ALERT} = useRootContext();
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

    // ユーザーの全バイクデータ取得
    const getUserBikes = useCallback(() => {
        setLoading(true);
        api.get(REQUEST_URI+"/getUserBikes")
            .then((response) => {
                const {status, error, bikes} = response.data;
                if (status === 200) {
                    setBikes(bikes);
                } else {
                    console.error(error);
                }
            })
            .catch((error) => console.error(error))
            .finally(() => setLoading(false));
    }, []);


    return {

    };
};

export default useBike;