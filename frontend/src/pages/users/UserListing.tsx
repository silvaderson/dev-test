import React, { Suspense, useEffect, useRef, useState } from "react";
import { Button, Card, Row } from "react-bootstrap";
import { NAVIGATION_PATH } from "@/constants";
import DataTable, { DataTableType } from "@/components/DataTable";
import { Link, useNavigate } from "react-router-dom";
import { mountRoute } from "@/utils/mountRoute";
import Loader from "@/components/Loader";
import UserService from "@/services/UserService";
import { User } from "@/types/api/User";

const UserListing = () => {
    const navigate = useNavigate();
    const [date, setDate] = useState<Date>();

    useEffect(() => {
        setDate(new Date());
    }, []);

    return <>
        <Row style={{ justifyContent: "end", margin: "10px 0" }}>
            <Link to={NAVIGATION_PATH.USERS.CREATE.ABSOLUTE}>
                <Button style={{ maxWidth: "fit-content", float: "right" }}>Adicionar</Button>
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
                        
                        {Header: "Ações", accessor: "id", Cell: ({ row}: any ) => (
                            <Link to={mountRoute(NAVIGATION_PATH.USERS.EDIT.ABSOLUTE, { id: row.original.id })}>
                                <Button variant="outline-primary" size="sm">
                                    Editar
                                </Button>
                            </Link>
                        )}
                    ]}
                    query={async () => {
                        return await UserService.getAll();
                    }}
                    queryName={["user", "listing", date]}
                />
            </Suspense>
        </Card >
    </>
}

export default UserListing;