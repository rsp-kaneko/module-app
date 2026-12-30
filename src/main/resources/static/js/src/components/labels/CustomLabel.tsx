import { BarChart } from "@mui/icons-material";
import { Box, Divider, Typography } from "@mui/material";
import { FC, ReactNode } from "react";

type Props = {
    title: string;
    width?: number | string
    icon?: ReactNode;
}

const CustomLabel: FC<Props> = (({
    title,
    width = "inherit",
    icon = <BarChart />
}) => {
    return (
        <Box sx={{
            display: "flex",
            justifyContent: "start",
            alignItems: "center",
            color: "#357",
            backgroundColor: "#fff",
            padding: 0.5,
            borderRadius: 1,
            width: width
        }}>
            {icon}
            <Divider sx={{ height: "1rem", m: 0.5, borderColor: "#357" }} orientation="vertical" />
            <Typography component="span" sx={{fontWeight: "bold"}}>{title}</Typography>
        </Box>
    )
});

export default CustomLabel;