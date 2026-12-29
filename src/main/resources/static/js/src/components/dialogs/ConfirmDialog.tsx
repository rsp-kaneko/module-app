import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { FC } from "react";

type Props = {
    title: string
    message: string
    confirmLabel: string
    onConfirm: () => void
    onCancel: () => void
};

// 表示の切り替えは呼び出し側の条件付きレンダリングで行う
const ConfirmDialog: FC<Props> = ({
    title,
    message,
    confirmLabel,
    onConfirm,
    onCancel
}) => {
    return (
        <Dialog
            open
            onClose={onCancel}
            fullWidth
            maxWidth="xs"
            slotProps={{paper: {sx: {backgroundColor: "#357", color: "#fff", borderRadius: 4}}}}
        >
            <DialogTitle sx={{fontWeight: "bold", fontSize: "1.2rem"}}>{title}</DialogTitle>
            <DialogContent sx={{overflowWrap: "anywhere"}}>{message}</DialogContent>
            <DialogActions sx={{px: 3, pb: 2}}>
                <Button onClick={onCancel} sx={{color: "#fff"}}>キャンセル</Button>
                <Button variant="contained" color="error" onClick={onConfirm}>{confirmLabel}</Button>
            </DialogActions>
        </Dialog>
    )
};

export default ConfirmDialog;
