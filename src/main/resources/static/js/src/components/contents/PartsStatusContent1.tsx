import { FC } from "react";
import CustomCard from "../cards/CustomCard";
import { Box, Button, CardContent, Stack, Typography } from "@mui/material";
import { BarChart, DirectionsBike } from "@mui/icons-material";
import CustomLabel from "../labels/CustomLabel";
import CustomCircularProgress from "../progresses/CustomCircularProgress";

const PartsStatusContent1: FC = () => {

    return (
        <CustomCard
            mobileWidth="100%"
            title="駆動系パーツの耐久性"
            subTitle="チェーン・BB"
            avatarIcon={<BarChart />}
        >
            <CardContent sx={{
                display: "flex",
                flexDirection: {xs: "column", md: "row"},
                justifyContent: "center",
                alignItems: "center",
                gap: 4,
                color: "#fff"
            }}>
                <Box sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 2
                }}>
                    <CustomCircularProgress
                        title="チェーン耐久性"
                        size={150}
                        value={50}
                    />
                    <CustomCircularProgress
                        title="BB耐久性"
                        size={150}
                        value={50}
                    />
                </Box>
                <Stack spacing={1}>
                    <Box sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1
                    }}>
                        <CustomLabel
                            title="走行距離（1週間）"
                            icon={<DirectionsBike />}
                        />
                        <Typography component="span" sx={{fontWeight: "bold"}}>62 km</Typography>
                    </Box>
                    <Button variant="contained" color="warning">バイクの全パーツ詳細</Button>
                </Stack>
            </CardContent>
        </CustomCard>
    )
}

export default PartsStatusContent1;