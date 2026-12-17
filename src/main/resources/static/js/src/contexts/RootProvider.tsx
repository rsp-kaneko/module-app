import { FC, ReactNode, useState } from "react";
import { AuthState, RootContext, TopAlertProps } from "./RootContext";
import TopAlert from "../components/messages/TopAlert";

type Props = {
    children: ReactNode
}

const RootProvider: FC<Props> = ({children}) => {
    const [AUTH, SET_AUTH] = useState<AuthState>({status: "guest"})
    const [IS_LOAD, SET_IS_LOAD] = useState(false)
    const [REFRESH, SET_REFRESH] = useState(0)
    const [ALERT, SET_ALERT] = useState<TopAlertProps>({
        action: false,
        type: "info",
        message: ""
    })
    const values = {
        AUTH,
        SET_AUTH,
        IS_LOAD,
        SET_IS_LOAD,
        REFRESH,
        SET_REFRESH,
        ALERT,
        SET_ALERT
    }

    return (
        <RootContext.Provider value={values}>
            {children}

            <TopAlert />
        </RootContext.Provider>
    )
}

export default RootProvider