import { Box, LinearProgress, Typography } from "@mui/material";
import { FC } from "react";

type Props = {
    value?: number | undefined;
    color?: "inherit" | "primary" | "secondary" | "success" | "info" | "warning" | "error";
};

const CustomLinearProgress: FC<Props> = ({
    value = undefined,
    color = "inherit"
}) => {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', color: "#fff" }}>
            <Box sx={{ width: '100%', mr: 1 }}>
            <LinearProgress
                variant="determinate"
                value={value ? value : 0}
                color={color}
            />
            </Box>
            <Box sx={{ minWidth: "3rem" }}>
            <Typography variant="body2" sx={{ color: "#fff" }}>
                {value ? `${value} %` : "未設定"}
            </Typography>
            </Box>
        </Box>
    );
};

export default CustomLinearProgress;
