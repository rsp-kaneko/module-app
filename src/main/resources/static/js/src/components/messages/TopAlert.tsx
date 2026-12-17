import { Alert, Snackbar } from "@mui/material"
import { FC } from "react"
import { useRootContext } from "../../contexts/RootContext"

const TopAlert: FC = () => {
    const {ALERT, SET_ALERT} = useRootContext()

    return (
        <Snackbar
            open={ALERT.action}
            anchorOrigin={{vertical: "top", horizontal: "center"}}
            autoHideDuration={3000}
            onClose={() => SET_ALERT({...ALERT, action: false})}
        >
            <Alert severity={ALERT.type} onClose={() => SET_ALERT({...ALERT, action: false})}>
                {ALERT.message}
            </Alert>
        </Snackbar>
    )
}

export default TopAlert