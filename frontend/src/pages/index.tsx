import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Card, Row, Col } from "react-bootstrap";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import ClientService from "@/services/ClientService";
import UserService from "@/services/UserService";
import Loader from "@/components/Loader";

const WelcomePage = () => {
    const [totalClients, setTotalClients] = useState(0);
    const [totalUsers, setTotalUsers] = useState(0);
    const [chartData, setChartData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [clients, users] = await Promise.all([
                    ClientService.getAll(),
                    UserService.getAll()
                ]);

                setTotalClients(clients.length || 0);
                setTotalUsers(users.length || 0);

                const contagemPorEstado = clients.reduce((acc: any, client: any) => {
                    const estado = client.address?.state || "N/I"; 
                    acc[estado] = (acc[estado] || 0) + 1;
                    return acc;
                }, {});
                const dadosParaOGrafico = Object.keys(contagemPorEstado).map(estado => ({
                    name: estado,
                    quantidade: contagemPorEstado[estado]
                }));

                setChartData(dadosParaOGrafico);

            } catch (error) {
                console.error("Erro ao carregar os dados do dashboard", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    return (
        <React.Fragment>
            <Helmet title="Dashboard" />
            
            <Card className="mb-4 shadow-sm">
                <Card.Body>
                    <h1 className="h2">Bem-vindo(a) ao Teste de Avaliação!</h1>
                    <p className="lead mb-0">
                        Esta é a área logada do sistema. Abaixo você confere o resumo em tempo real dos dados cadastrados.
                    </p>
                </Card.Body>
            </Card>

            {loading ? (
                <><Loader /><br /><br /></>
            ) : (
                <>
                    <Row>
                        <Col md={6}>
                            <Card className="text-white bg-primary mb-4 shadow-sm">
                                <Card.Body>
                                    <Card.Title><i className="bi bi-people-fill me-2"></i> Total de Clientes</Card.Title>
                                    <h2 className="display-4 fw-bold">{totalClients}</h2>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={6}>
                            <Card className="text-white bg-success mb-4 shadow-sm">
                                <Card.Body>
                                    <Card.Title><i className="bi bi-person-badge me-2"></i> Total de Usuários</Card.Title>
                                    <h2 className="display-4 fw-bold">{totalUsers}</h2>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={12}>
                            <Card className="shadow-sm">
                                <Card.Header>
                                    <Card.Title>Clientes por Estado</Card.Title>
                                </Card.Header>
                                <Card.Body style={{ height: "350px" }}>
                                    {chartData.length > 0 ? (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={chartData}>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                                <XAxis dataKey="name" />
                                                <YAxis allowDecimals={false} />
                                                <Tooltip 
                                                    cursor={{fill: 'rgba(0,0,0,0.05)'}}
                                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                                                />
                                                <Bar dataKey="quantidade" fill="#4e73df" radius={[4, 4, 0, 0]} name="Clientes" />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    ) : (
                                        <div className="d-flex h-100 justify-content-center align-items-center text-muted">
                                            Nenhum cliente cadastrado com estado.
                                        </div>
                                    )}
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </>
            )}
        </React.Fragment>
    );
};

export default WelcomePage;