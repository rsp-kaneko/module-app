import { Delete, Edit, TwoWheeler } from "@mui/icons-material"
import { Box, Button, CardActions, CardContent, Divider, Stack, Typography } from "@mui/material"
import { FC } from "react"
import CustomCard from "./CustomCard"
import { Bike } from "../../hooks/useBike"
import { parseSpecJson } from "../../utils/spec"

type Props = {
    bike: Bike
    disabled?: boolean
    onEdit: (bike: Bike) => void
    onDelete: (bike: Bike) => void
}

const BikeCard: FC<Props> = ({
    bike,
    disabled = false,
    onEdit,
    onDelete
}) => {
    const rows = [
        {key: "price", title: "価格", content: bike.price != null ? `${bike.price.toLocaleString()}円` : "-"},
        {key: "purchaseDate", title: "購入日", content: bike.purchaseDate || "-"},
        ...parseSpecJson(bike.specJson).map(({title, content}) => ({key: `spec-${title}`, title, content}))
    ]

    return (
        <CustomCard
            title={bike.modelName}
            subTitle={bike.makerName}
            avatarIcon={<TwoWheeler />}
        >
            <CardContent>
                <Stack spacing={1} sx={{backgroundColor: "#e5e5e5", borderRadius: 2, p: 2}}>
                    {rows.map(({key, title, content}) => (
                        <Box key={key} sx={{display: "flex", justifyContent: "space-between", gap: 2}}>
                            <Typography sx={{color: "#555", fontWeight: "bold", fontSize: "0.9rem", overflowWrap: "anywhere"}}>
                                {title}
                            </Typography>
                            <Typography sx={{fontSize: "0.9rem", textAlign: "right", overflowWrap: "anywhere"}}>
                                {content}
                            </Typography>
                        </Box>
                    ))}
                </Stack>
            </CardContent>
            <Divider sx={{borderColor: "#fff"}} />
            <CardActions sx={{justifyContent: "flex-end"}}>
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
                    color="warning"
                    startIcon={<Edit />}
                    disabled={disabled}
                    onClick={() => onEdit(bike)}
                >
                    編集
                </Button>
            </CardActions>
        </CustomCard>
    )
}

export default BikeCard
