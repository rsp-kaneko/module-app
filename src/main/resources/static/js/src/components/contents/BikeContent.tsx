import { FC, useEffect, useState } from "react";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";
import useBike, { Bike, BikeData } from "../../hooks/useBike";
import { useRootContext } from "../../contexts/RootContext";
import BikeCard from "../cards/BikeCard";
import ConfirmDialog from "../dialogs/ConfirmDialog";
import BikeForm from "../forms/BikeForm";

const BikeContent: FC = () => {
    const {REFRESH} = useRootContext();
    const {
        loading,
        bikes,
        data,
        setData,
        getUserBikes,
        createBike,
        editBike,
        deleteBike
    } = useBike();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<Bike | null>(null);

    // 初回表示時、および登録・更新・削除の成功時（REFRESH更新時）に一覧へ戻して再取得
    useEffect(() => {
        setIsFormOpen(false);
        getUserBikes();
    }, [REFRESH]);

    const handleOpenCreate = () => {
        setData({
            makerName: "",
            modelName: "",
            price: undefined,
            purchaseDate: "",
            specJson: ""
        });
        setIsFormOpen(true);
    };

    const handleOpenEdit = (bike: Bike) => {
        setData({
            id: bike.id,
            makerName: bike.makerName ?? "",
            modelName: bike.modelName,
            price: bike.price ?? undefined,
            purchaseDate: bike.purchaseDate ?? "",
            specJson: bike.specJson ?? ""
        });
        setIsFormOpen(true);
    };

    const handleSubmit = (submitData: BikeData) => {
        if (submitData.id) {
            editBike(submitData);
        } else {
            createBike(submitData);
        }
    };

    const handleDelete = (bike: Bike) => {
        setDeleteTarget(null);
        deleteBike(bike.id);
    };

    if (isFormOpen) {
        return (
            <section>
                <BikeForm
                    data={data}
                    setData={setData}
                    loading={loading}
                    onSubmit={handleSubmit}
                    onCancel={() => setIsFormOpen(false)}
                />
            </section>
        );
    }

    return (
        <section>
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2}}>
                <Typography component="h2" sx={{color: "#555", fontWeight: "bold", fontSize: "1.2rem"}}>
                    バイク一覧
                </Typography>
                <Button
                    variant="contained"
                    color="warning"
                    startIcon={<Add />}
                    onClick={handleOpenCreate}
                >
                    新規登録
                </Button>
            </Box>

            {bikes.length === 0 ? (
                <Box sx={{textAlign: "center", color: "#555", py: 8}}>
                    {loading ? <CircularProgress color="warning" /> : "バイクが登録されていません"}
                </Box>
            ) : (
                <Box sx={{
                    display: "grid",
                    gridTemplateColumns: {xs: "minmax(0, 1fr)", lg: "repeat(2, minmax(0, 1fr))"},
                    alignItems: "start",
                    gap: 2
                }}>
                    {bikes.map((bike) => (
                        <BikeCard
                            key={bike.id}
                            bike={bike}
                            disabled={loading}
                            onEdit={handleOpenEdit}
                            onDelete={setDeleteTarget}
                        />
                    ))}
                </Box>
            )}

            {deleteTarget && (
                <ConfirmDialog
                    title="バイク削除"
                    message={`「${deleteTarget.modelName}」を削除しますか？`}
                    confirmLabel="削除"
                    onConfirm={() => handleDelete(deleteTarget)}
                    onCancel={() => setDeleteTarget(null)}
                />
            )}
        </section>
    );
};

export default BikeContent;
