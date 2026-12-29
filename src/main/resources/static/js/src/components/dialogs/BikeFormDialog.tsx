import { Dialog, DialogTitle, useMediaQuery, useTheme } from "@mui/material";
import { Dispatch, FC, SetStateAction } from "react";
import BikeForm from "../forms/BikeForm";
import { BikeData } from "../../hooks/useBike";

type Props = {
    data: BikeData
    setData: Dispatch<SetStateAction<BikeData>>
    loading: boolean
    onSubmit: (data: BikeData) => void
    onClose: () => void
};

// 表示の切り替えは呼び出し側の条件付きレンダリングで行う（開くたびに入力状態を初期化するため）
const BikeFormDialog: FC<Props> = ({data, setData, loading, onSubmit, onClose}) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    // 入力内容が消えないよう、背景クリックと送信中は閉じない
    const handleClose = (_: object, reason: "backdropClick" | "escapeKeyDown") => {
        if (loading || reason === "backdropClick") return;
        onClose();
    };

    return (
        <Dialog
            open
            onClose={handleClose}
            fullWidth
            maxWidth="sm"
            fullScreen={isMobile}
            slotProps={{paper: {sx: {backgroundColor: "#357", color: "#fff", borderRadius: {xs: 0, sm: 4}}}}}
        >
            <DialogTitle sx={{fontWeight: "bold", fontSize: "1.2rem"}}>
                {data.id ? "バイク編集" : "バイク登録"}
            </DialogTitle>
            <BikeForm
                data={data}
                setData={setData}
                loading={loading}
                onSubmit={onSubmit}
                onCancel={onClose}
            />
        </Dialog>
    )
};

export default BikeFormDialog;
