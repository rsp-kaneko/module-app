import { CheckCircle, Delete, Edit, PedalBike } from "@mui/icons-material";
import { alpha, Box, Button, CardActions, CardContent, Divider, Radio, Stack, Typography } from "@mui/material";
import { keyframes } from "@mui/material/styles";
import { FC } from "react";
import CustomCard from "./CustomCard";
import { Bike } from "../../hooks/useBike";
import { parseSpecJson } from "../../utils/spec";

type Props = {
    bike: Bike
    selected?: boolean
    disabled?: boolean
    onSelect: (bike: Bike) => void
    onEdit: (bike: Bike) => void
    onDelete: (bike: Bike) => void
};

// 選択中カードの発光エフェクト
const selectedGlow = keyframes`
    0%, 100% { box-shadow: 0 0 0 3px #5ee, 0 0 12px 2px ${alpha("#5ee", 0.4)}; }
    50% { box-shadow: 0 0 0 3px #5ee, 0 0 24px 6px ${alpha("#5ee", 0.7)}; }
`;

const BikeCard: FC<Props> = ({
    bike,
    selected = false,
    disabled = false,
    onSelect,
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
            avatarIcon={<PedalBike />}
            mobileWidth="100%"
            onClick={() => onSelect(bike)}
            sx={{
                position: "relative",
                height: {xs: "auto", sm: 400},
                display: "flex",
                flexDirection: "column",
                borderRadius: 6,
                cursor: "pointer",
                transition: "box-shadow 0.3s, transform 0.3s",
                // 右上のラジオボタンとタイトルが重ならないよう余白を確保
                "& .MuiCardHeader-root": {pr: 7},
                ...(selected ? {
                    boxShadow: `0 0 0 3px #5ee, 0 0 16px 4px ${alpha("#5ee", 0.5)}`,
                    transform: "translateY(-4px)",
                    animation: `${selectedGlow} 2.4s ease-in-out infinite`,
                    "@media (prefers-reduced-motion: reduce)": {animation: "none"}
                } : {
                    boxShadow: `0 4px 16px ${alpha("#1b2c3d", 0.3)}`,
                    "&:hover": {
                        boxShadow: `0 0 0 2px ${alpha("#5ee", 0.5)}, 0 6px 20px ${alpha("#1b2c3d", 0.4)}`
                    }
                })
            }}
        >
            <Radio
                name="selectBike"
                value={bike.id}
                checked={selected}
                onChange={() => onSelect(bike)}
                checkedIcon={<CheckCircle />}
                slotProps={{input: {"aria-label": `${bike.modelName}を選択`}}}
                sx={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    color: alpha("#fff", 0.6),
                    "&.Mui-checked": {color: "#5ee"}
                }}
            />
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
            {/* 削除・編集ボタンの領域（余白を含む）はクリックしてもカードを選択させない */}
            <CardActions
                onClick={(event) => event.stopPropagation()}
                sx={{justifyContent: "flex-end", px: 2, cursor: "default"}}
            >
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
