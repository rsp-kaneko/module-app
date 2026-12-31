import { FC, useState } from "react";
import CustomCard from "../cards/CustomCard";
import { Box, Button, CardContent, Stack, Typography } from "@mui/material";
import { BarChart, DirectionsBike } from "@mui/icons-material";
import CustomLabel from "../labels/CustomLabel";
import CustomCircularProgress from "../progresses/CustomCircularProgress";
import PartsItemsDialog from "../dialogs/PartsItemsDialog";
import { Bike } from "../../hooks/useBike";

type Props = {
    selectBike: Bike | null;
}

const PartsStatusContent1: FC<Props> = ({selectBike}) => {
    const [open, setOpen] = useState(false);
    const handleOpenDialog = () => setOpen(true);

    return (
        <>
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
                                title="走行距離（合計）"
                                icon={<DirectionsBike />}
                            />
                            <Typography component="span" sx={{fontWeight: "bold"}}>62,000 km</Typography>
                        </Box>
                        <Button
                            variant="contained"
                            color="warning"
                            onClick={handleOpenDialog}
                        >
                            バイクの全パーツ詳細
                        </Button>
                    </Stack>
                </CardContent>
            </CustomCard>

            <PartsItemsDialog
                open={open}
                onClose={() => setOpen(false)}
                selectBike={selectBike}
            />
        </>
    )
}

export default PartsStatusContent1;