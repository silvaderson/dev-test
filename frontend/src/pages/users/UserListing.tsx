import React, { Suspense, useEffect, useState, useRef } from "react";
import { Button, Card, Row } from "react-bootstrap";
import { NAVIGATION_PATH } from "@/constants";
import { User } from "@/types/api/User";
import DataTable, { DataTableType } from "@/components/DataTable";
import { ActionItemType, CrudActions } from "@/components/CrudActions";
import { Link, useNavigate } from "react-router-dom";
import { mountRoute } from "@/utils/mountRoute";
import Loader from "@/components/Loader";
import UserService from "@/services/UserService";

const UserListing = () => {
    const navigate = useNavigate();
    const [date, setDate] = useState<Date>();

    useEffect(() => {
        setDate(new Date());
    }, []);

    return <>
        <Row className="row-client">
            <Link to={NAVIGATION_PATH.USERS.CREATE.ABSOLUTE}>
                <Button className="btn-add">Adicionar</Button>
            </Link>
        </Row>
        <Card >
            <Card.Title></Card.Title>
            <Card.Header>
                <Card.Title>
                    Usuários
                </Card.Title>
            </Card.Header>
            <Suspense fallback={<><Loader /><br /><br /></>}>
                <DataTable<User, any>
                    thin
                    columns={[

                        { Header: "Nome", accessor: "username" },
                        { Header: "Perfil", accessor: "profile" },
                        {
                            Header: "Ações",
                            accessor: "id",
                            Cell: ({ row }) => {
                                return (
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => navigate(`/usuarios/editar/${row.original.id}`)}>
                                        Editar
                                    </button>
                                );
                            }
                        }
                    ]}

                    query={async (filters) => {
                        return await UserService.getAll();
                    }}
                    fetchButton
                    cleanButton
                    filters={[]}
                    queryName={["user", "listing", date]}
                />
            </Suspense>
        </Card >
    </>
}

export default UserListing;