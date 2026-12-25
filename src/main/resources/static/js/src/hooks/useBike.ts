import { User } from "./useUser";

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