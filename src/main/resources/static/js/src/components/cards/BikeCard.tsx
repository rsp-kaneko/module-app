import { Delete, Edit, TwoWheeler } from "@mui/icons-material";
import { alpha, Box, Button, CardActions, CardContent, Divider, Stack, Typography } from "@mui/material";
import { FC } from "react";
import CustomCard from "./CustomCard";
import { Bike } from "../../hooks/useBike";
import { parseSpecJson } from "../../utils/spec";

type Props = {
    bike: Bike
    disabled?: boolean
    onEdit: (bike: Bike) => void
    onDelete: (bike: Bike) => void
};

const BikeCard: FC<Props> = ({
    bike,
    disabled = false,
    onEdit,
    onDelete
}) => {
    const rows = [
        {key: "price", title: "価格", content: bike.price != null ? `${bike.price.toLocaleString()}円` : "-"},
        {key: "purchaseDate", title: "購入日", content: new Date(bike.purchaseDate).toLocaleDateString("sv-SE") || "-"},
        ...parseSpecJson(bike.specJson).map(({title, content}) => ({key: `spec-${title}`, title, content}))
    ];

    return (
        <CustomCard
            title={bike.modelName}
            subTitle={bike.makerName}
            avatarIcon={<TwoWheeler />}
            mobileWidth="100%"
            sx={{
                height: {xs: "auto", sm: 400},
                display: "flex",
                flexDirection: "column",
                borderRadius: 6,
                boxShadow: `0 4px 16px ${alpha("#1b2c3d", 0.3)}`
            }}
        >
            {/* スペック項目が多い場合はカードの高さを保ち、この領域だけスクロールさせる */}
            <CardContent sx={{flex: 1, minHeight: 0, overflowY: "auto", pt: 0}}>
                <Stack spacing={1} sx={{backgroundColor: alpha("#fff", 0.1), borderRadius: 2, p: 2}}>
                    {rows.map(({key, title, content}) => (
                        <Box key={key} sx={{display: "flex", justifyContent: "space-between", gap: 2, color: "#fff"}}>
                            <Typography sx={{fontWeight: "bold", fontSize: "0.9rem", overflowWrap: "anywhere"}}>
                                {title}
                            </Typography>
                            <Typography sx={{fontSize: "0.9rem", textAlign: "right", overflowWrap: "anywhere"}}>
                                {content}
                            </Typography>
                        </Box>
                    ))}
                </Stack>
            </CardContent>
            <Divider sx={{borderColor: alpha("#fff", 0.4)}} />
            <CardActions sx={{justifyContent: "flex-end", px: 2}}>
                <Button
                    startIcon={<Delete />}
                    disabled={disabled}
                    onClick={() => onDelete(bike)}
                    sx={{color: "#fff"}}
                >
                    削除
                </Button>
                <Button
                    variant="contained"
                    color="info"
                    startIcon={<Edit />}
                    disabled={disabled}
                    onClick={() => onEdit(bike)}
                >
                    編集
                </Button>
            </CardActions>
        </CustomCard>
    )
};

export default BikeCard;
