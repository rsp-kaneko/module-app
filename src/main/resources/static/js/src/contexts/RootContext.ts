import { createContext, Dispatch, SetStateAction, useContext } from "react";
import { User } from "../hooks/useUser";

export type AuthState = { status: 'guest'; user?: User; } | { status: 'authenticated'; user: User; };
export type TopAlertProps = {
    action: boolean
    type: "info" | "success" | "warning" | "error"
    message: string
}

type Props = {
    AUTH: AuthState
    SET_AUTH: Dispatch<SetStateAction<AuthState>>
    IS_LOAD: boolean
    SET_IS_LOAD: Dispatch<SetStateAction<boolean>>
    REFRESH: number
    SET_REFRESH: Dispatch<SetStateAction<number>>
    ALERT: TopAlertProps
    SET_ALERT: Dispatch<SetStateAction<TopAlertProps>>
}

export const RootContext = createContext({} as Props)
export const useRootContext = () => useContext(RootContext)