import { Box, CircularProgress, Typography } from "@mui/material";
import { Dispatch, FC, SetStateAction, useEffect, useState } from "react";
import BikeCard from "../cards/BikeCard";
import CreateBikeCard from "../cards/CreateBikeCard";
import BikeFormDialog from "../dialogs/BikeFormDialog";
import ConfirmDialog from "../dialogs/ConfirmDialog";
import useBike, { Bike, BikeData } from "../../hooks/useBike";
import { useRootContext } from "../../contexts/RootContext";
import { Warning } from "@mui/icons-material";
import OutlineCustomCard from "../cards/OutlineCustomCard";

type Props = {
    selectBike: Bike | null;
    setSelectBike: Dispatch<SetStateAction<Bike | null>>;
};

const BikeContent: FC<Props> = ({
    selectBike,
    setSelectBike
}) => {
    const {REFRESH} = useRootContext();
    const {loading, data, setData, bikes, getUserBikes, createBike, updateBike, deleteBike} = useBike();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState<Bike | null>(null);

    // 初回表示時、および登録・更新・削除の成功時（REFRESH更新時）にダイアログを閉じて再取得
    useEffect(() => {
        setIsFormOpen(false);
        getUserBikes();
    }, [REFRESH]);

    // 選択中のバイクが一覧にない場合（初回表示・削除後）は、購入日が最新のバイク（一覧の先頭）を選択。データがなければ null
    useEffect(() => {
        setSelectBike((prev) => bikes.find((bike) => bike.id === prev?.id) != null ? prev : bikes[0] ?? null);
    }, [bikes]);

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
            purchaseDate: bike.purchaseDate ? new Date(bike.purchaseDate).toLocaleDateString("sv-SE") : "",
            specJson: bike.specJson ?? ""
        });
        setIsFormOpen(true);
    };

    const handleSubmit = (submitData: BikeData) => {
        if (submitData.id) {
            updateBike(submitData);
        } else {
            createBike(submitData);
        }
    };

    const handleDelete = (bike: Bike) => {
        setDeleteTarget(null);
        deleteBike(bike.id);
    };

    return (
        <>
            <OutlineCustomCard>
                <Box sx={{
                    display: "grid",
                    // 画面幅に応じて列数を自動調整（1列あたり最小300px、狭い画面では1列）
                    gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
                    gap: 2
                }}>                
                    <CreateBikeCard onClick={handleOpenCreate} />
                    {bikes.map((bike) => (
                        <BikeCard
                            key={bike.id}
                            bike={bike}
                            selected={bike.id === selectBike?.id}
                            disabled={loading}
                            onSelect={setSelectBike}
                            onEdit={handleOpenEdit}
                            onDelete={setDeleteTarget}
                        />
                    ))}
                    {bikes.length === 0 && (
                        <Box sx={{
                            gridColumn: "1 / -1",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            color: "#777",
                            minHeight: 200
                        }}>
                            {loading ? <CircularProgress color="inherit" /> : (
                                <Box sx={{textAlign: "center"}}>
                                    <Warning sx={{fontSize: {xs: "5rem", sm: "8rem"}}} />
                                    <Typography component="h5" sx={{fontWeight: "bold"}}>バイクデータがありません</Typography>
                                </Box>
                            )}
                        </Box>
                    )}
                </Box>
            </OutlineCustomCard>

            {isFormOpen && (
                <BikeFormDialog
                    data={data}
                    setData={setData}
                    loading={loading}
                    onSubmit={handleSubmit}
                    onClose={() => setIsFormOpen(false)}
                />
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
        </>
    )
};

export default BikeContent;
