import React, { Suspense, useEffect, useState } from "react";
import { Button, Card, Row } from "react-bootstrap";
import { NAVIGATION_PATH } from "@/constants";
import { Client } from "@/types/api/Client";
import DataTable, { DataTableType } from "@/components/DataTable";
import { ActionItemType, CrudActions } from "@/components/CrudActions";
import { Link, useNavigate } from "react-router-dom";
import { mountRoute } from "@/utils/mountRoute";
import Loader from "@/components/Loader";
import ClientService from "@/services/ClientService";
import { TextFormFieldType } from "@/components/form/TextFormField/TextFormFieldType";

const ClientListing = () => {
    const navigate = useNavigate();
    const [date, setDate] = useState<Date>();

    useEffect(() => {
        setDate(new Date());
    }, []);

    return <>
        <Row style={{ justifyContent: "end", margin: "10px 0" }}>
            <Link to={NAVIGATION_PATH.CLIENTS.CREATE.ABSOLUTE}>
                <Button style={{ maxWidth: "fit-content", float: "right" }}>Adicionar</Button>
            </Link>
        </Row>
        <Card >
            <Card.Title></Card.Title>
            <Card.Header>
                <Card.Title>
                    Clientes
                </Card.Title>
            </Card.Header>
            <Suspense fallback={<><Loader /><br /><br /></>}>
                <DataTable<Client, any>
                    thin
                    columns={[
                        
                        { Header: "Nome", accessor: "firstName" },
                        { Header: "Sobrenome", accessor: "lastName" },
                        { Header: "Email", accessor: "email" },
                        { Header: "Telefone", accessor: "phoneNumber" },
                        { Header: "Data de Nascimento", accessor: "birthDate" },
                        { Header: "Documento", accessor: "documentNumber" },
                        {Header: "Ações", accessor: "id", Cell: ({ row}: any ) => (
                            <Link to={mountRoute(NAVIGATION_PATH.CLIENTS.EDIT.ABSOLUTE, { id: row.original.id })}>
                                <Button variant="outline-primary" size="sm">
                                    Editar
                                </Button>
                            </Link>
                        )}
                    ]}
                    query={async (filters: any[]) => {

                        const documentValue = filters?.[0]?.value;

                        if (documentValue) {
                            const result = await ClientService.getByDocument(documentValue);
                            if (!result) {
                                return [];
                            }
                            return Array.isArray(result) ? result : [result];
                        } else {
                            return await ClientService.getAll();
                        }
                    }}
                    fetchButton
                    cleanButton
                    filters={[
                        {
                            componentType: TextFormFieldType.INPUT,
                            name: "document",
                            label: "Buscar por Documento",
                            placeholder: "Digite o número do documento",
                        }
                    ]}
                    queryName={["client", "listing", date]}
                />
            </Suspense>
        </Card >
    </>
}

export default ClientListing;