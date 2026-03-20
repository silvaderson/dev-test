import { Suspense, useEffect, useState, useRef } from "react";
import { Button, Card, Row, Form, Col } from "react-bootstrap";
import { NAVIGATION_PATH } from "@/constants";
import { Client } from "@/types/api/Client";
import DataTable from "@/components/DataTable";
import { Link, useNavigate } from "react-router-dom";
import Loader from "@/components/Loader";
import ClientService from "@/services/ClientService";
import { toastr } from "@/utils/toastr";

const ClientListing = () => {
    const navigate = useNavigate();
    const [date, setDate] = useState<Date>();
    const [document, setDocument] = useState("");
    const fileInput = useRef<HTMLInputElement>(null);

    const btnImportClick = () => {
        fileInput.current?.click();
    };

    const btnFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            try {
                if (file.type !== "text/csv" && !file.name.endsWith(".csv")) {
                    toastr({ title: "Por favor, selecione um arquivo CSV.", icon: "error" });
                    return;
                }
                await ClientService.uploadCsv(file);
                toastr({ title: "Arquivo enviado com sucesso! O processamento ocorrerá em background.", icon: "success" });
                event.target.value = "";
            } catch (error) {
                console.error("Erro no upload:", error);
                toastr({ title: "Falha ao enviar o arquivo.", icon: "error" });
            }
        }
    };

    const btnSearch = () => {
        setDate(new Date());
    };

    const btnClear = () => {
        setDocument("");
        setDate(new Date());
    };

    useEffect(() => {
        setDate(new Date());
    }, []);

    return <>
        <Row className="row-client">
            <Link to={NAVIGATION_PATH.CLIENTS.CREATE.ABSOLUTE}>
                <Button className="btn-add">Adicionar</Button>
            </Link>
        </Row>
        <Card >
            <Card.Header className="card-header-client">
                <Card.Title style={{ marginBottom: 0 }}>Clientes</Card.Title>
                <div className="document-number">
                    <Form.Control
                        type="text"
                        placeholder="Número de documento..."
                        value={document}
                        onChange={(e) => setDocument(e.target.value)}
                        className="document-number-control"
                    />
                    <Button variant="primary" onClick={btnSearch}>Buscar</Button>
                    <Button variant="secondary" onClick={btnClear}>Limpar</Button>
                    <input
                        type="file"
                        ref={fileInput}
                        style={{ display: 'none' }}
                        accept=".csv"
                        onChange={btnFileChange}
                    />
                    <Button className="btn-add" variant="outline-secondary" onClick={btnImportClick}>Importar CSV</Button>
                </div>
            </Card.Header>

            <Suspense fallback={<><Loader /><br /><br /></>}>
                <DataTable<Client, any>
                    thin
                    columns={[

                        { Header: "Nome", accessor: "firstName" },
                        { Header: "Sobrenome", accessor: "lastName" },
                        {
                            Header: "Data de nascimento",
                            accessor: "birthDate",
                            Cell: ({ value }: { value: string }) => {
                                if (!value) return "";
                                const [year, month, day] = value.split("T")[0].split("-");
                                return `${day}/${month}/${year}`;
                            }
                        },
                        { Header: "Email", accessor: "email" },
                        { Header: "Telefone", accessor: "phoneNumber" },
                        { Header: "Documento", accessor: "documentNumber" },
                        {
                            Header: "Ações",
                            accessor: "id",
                            Cell: ({ row }) => {
                                return (
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => navigate(`/clientes/editar/${row.original.id}`)}>
                                        Editar
                                    </button>
                                );
                            }
                        }
                    ]}
                    query={async () => {
                        return await ClientService.getAll(document);
                    }}
                    fetchButton={false}
                    cleanButton={false}
                    filters={[]}
                    queryName={["client", "listing", document, date]}
                />
            </Suspense>
        </Card >
    </>
}

export default ClientListing;