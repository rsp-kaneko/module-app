import { FC } from "react";
import CustomCard from "../cards/CustomCard";
import { Box, CardContent, Stack } from "@mui/material";
import { BarChart, Settings } from "@mui/icons-material";
import CustomLabel from "../labels/CustomLabel";
import CustomLinearProgress from "../progresses/CustomLinearProgress";

const PartsStatusContent2: FC = () => {

    return (
        <CustomCard
            mobileWidth="100%"
            title="その他パーツの耐久性"
            subTitle="クランク・スプロケット等"
            avatarIcon={<BarChart />}
        >
            <CardContent>
                <Box sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2
                }}>
                    <Stack spacing={0.5}>
                        <CustomLabel
                            title="クランク耐久性"
                            width={200}
                            icon={<Settings />}
                        />
                        <CustomLinearProgress
                            value={50}
                        />
                    </Stack>
                    <Stack spacing={0.5}>
                        <CustomLabel
                            title="スプロケット耐久性"
                            width={200}
                            icon={<Settings />}
                        />
                        <CustomLinearProgress
                            value={50}
                        />
                    </Stack>
                </Box>
            </CardContent>
        </CustomCard>
    )
}

export default PartsStatusContent2;