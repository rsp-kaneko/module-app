import { UploadFile } from "@mui/icons-material";
import { alpha, Box, ButtonBase, Typography } from "@mui/material";
import { FC } from "react";

type Props = {
    onClick: () => void
};

const CreateBikeCard: FC<Props> = ({onClick}) => {

    return (
        <ButtonBase onClick={onClick} sx={{
            // カードと同じ高さに引き伸ばされないよう、グリッドの1行を専有させる
            gridColumn: "1 / -1",
            justifySelf: "start",
            width: {xs: "100%", sm: "auto"},
            height: 56,
            position: "relative",
            overflow: "hidden",
            border: "2px dashed #0aa",
            borderRadius: 2,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "linear-gradient(135deg, #357 0%, #1b2c3d 100%)",
            boxShadow: `0 2px 8px ${alpha("#1b2c3d", 0.3)}`,
            cursor: "pointer",
            transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s",
            // グラデーションは transition が効かないため、hover用の背景を重ねて opacity で切り替える
            "&::before": {
                content: '""',
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, #088 0%, #357 100%)",
                opacity: 0,
                transition: "opacity 0.3s"
            },
            "&:hover, &:focus-visible": {
                borderColor: "#5ee",
                boxShadow: `0 4px 12px ${alpha("#0aa", 0.45)}`,
                transform: "translateY(-2px)"
            },
            "&:hover::before, &:focus-visible::before": {
                opacity: 1
            },
            "&:hover .create-bike-icon, &:focus-visible .create-bike-icon": {
                color: "#fff",
                backgroundColor: alpha("#fff", 0.2),
                transform: "scale(1.08)"
            }
        }}>
            <Box sx={{position: "relative", display: "flex", alignItems: "center", gap: 1.5, px: 2.5}}>
                <Box className="create-bike-icon" sx={{
                    width: 36,
                    height: 36,
                    flexShrink: 0,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: "50%",
                    color: "#5ee",
                    backgroundColor: alpha("#0aa", 0.2),
                    transition: "color 0.3s, background-color 0.3s, transform 0.3s"
                }}>
                    <UploadFile sx={{fontSize: "1.25rem"}} />
                </Box>
                <Typography component="h5" sx={{
                    fontSize: "1rem",
                    fontWeight: "bold",
                    letterSpacing: "0.05em",
                    color: "#fff"
                }}>バイクデータを追加</Typography>
            </Box>
        </ButtonBase>
    )
};

export default CreateBikeCard;