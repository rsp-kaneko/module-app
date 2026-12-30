import { Box, CircularProgress, Typography } from "@mui/material";
import { FC } from "react";

type Props = {
    title: string;
    size?: number;
    color?: "inherit" | "primary" | "secondary" | "success" | "info" | "warning" | "error";
    value?: number | undefined;
};

const CustomCircularProgress: FC<Props> = ({
    title,
    size = 100,
    color = "inherit",
    value = undefined
}) => {
    return (
        <Box sx={{ position: 'relative', display: 'inline-flex' }}>
            <CircularProgress
                variant="determinate"
                aria-label="Upload photos"
                value={value ? value : 0}
                enableTrackSlot
                color={color}
                size={size}
            />
            <Box sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                position: 'absolute',
                display: 'flex',
                flexDirection: "column",
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <Typography
                    component="p"
                    sx={{fontWeight: "bold", fontSize: size / 10}}
                >
                    {title}
                </Typography>
                <Typography
                    variant="caption"
                    component="div"
                    sx={{ color: "#fff", fontSize: size / 9, fontWeight: "bold" }}
                >
                    {value ? `${value} %` : "未設定"}
                </Typography>
            </Box>
        </Box>
    );
};

export default CustomCircularProgress;