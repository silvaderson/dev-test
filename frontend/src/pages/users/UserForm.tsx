import React, { Suspense } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Card, Form, Row, Col } from "react-bootstrap";
import { Formik } from "formik";
import { Helmet } from "react-helmet-async";
import { useSuspenseQuery } from "@tanstack/react-query";
import { NAVIGATION_PATH } from "@/constants";
import Loader from "@/components/Loader";
import { TextFormFieldType } from "@/components/form/TextFormField/TextFormFieldType";
import UserService from "@/services/UserService";
import { User } from "@/types/api/User"; 
import { toastr } from "@/utils/toastr";
import { UserProfile } from "@/types/api/enums/UserProfile";
import { TextFormField } from "@/components/form/TextFormField/TextFormField";


const INITIAL_VALUES: User = {
    username: "",
    password: "",
    profile: UserProfile.Operator 
};

const UserForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const { data } = useSuspenseQuery<User>({
        queryKey: id ? ["user", id] : ["user", "new"],
        meta: {
            fetchFn: async () => {
                if (!id) return INITIAL_VALUES;

                try {
                    const userEntity = await UserService.getById(id);
                    toastr({ title: "Dados do usuário carregados com sucesso", icon: "success" });
                    return { ...userEntity, password: "" };
                } catch (error) {
                    toastr({ title: "Não foi possível carregar os dados do usuário", icon: "error" });
                    console.error("Erro ao buscar usuário:", error);
                    return INITIAL_VALUES;
                }
            },
        },
    });

    async function onSubmit(values: User) {
        try {
            if (id) {
                await UserService.update(id, values);
                toastr({ title: "Usuário atualizado com sucesso", icon: "success" });
            } else {
                await UserService.create(values);
                toastr({ title: "Usuário criado com sucesso", icon: "success" });
            }

            navigate(NAVIGATION_PATH.USERS.LISTING.ABSOLUTE);
        } catch (err: any) {
            toastr({ title: "Erro", text: err.message, icon: "error" });
        }
    }

    const title = id ? "Editar Usuário" : "Novo Usuário";

    return (
        <React.Fragment>
            <Helmet title={title} />
            <Suspense fallback={<><Loader /><br /><br /></>}>
                <Card>
                    <Card.Header>
                        <Card.Title>{title}</Card.Title>
                    </Card.Header>
                    <Card.Body>
                        <Formik
                            initialValues={data}
                            onSubmit={onSubmit}
                            enableReinitialize={true}
                        >
                            {({
                                handleSubmit,
                                handleChange,
                                handleBlur,
                                errors,
                                values,
                                isSubmitting,
                                isValid,
                            }) => (
                                <Form noValidate onSubmit={handleSubmit}>
                                    <Row>
                                        <Col md={6}>
                                            <TextFormField
                                                componentType={TextFormFieldType.INPUT}
                                                name="username"
                                                label="Nome"
                                                required
                                                placeholder="Nome do Usuário"
                                                handleBlur={handleBlur}
                                                handleChange={handleChange}
                                                value={values.username}
                                                formikError={errors.username}
                                            />
                                        </Col>
                                    </Row>
                                    <br />
                                    <Row>
                                        <Col md={6}>
                                            <TextFormField
                                                componentType={TextFormFieldType.INPUT}
                                                type="password"
                                                name="password"
                                                label={id ? "Nova Senha (deixe em branco para manter)" : "Senha"}
                                                required={!id}
                                                placeholder="********"
                                                handleBlur={handleBlur}
                                                handleChange={handleChange}
                                                value={values.password}
                                                formikError={errors.password}
                                            />
                                        </Col>
                                        <Col md={6}>
                                            <Form.Group>
                                                <Form.Label>Perfil de Acesso *</Form.Label>
                                                <Form.Select
                                                    name="profile"
                                                    value={values.profile}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                >
                                                    <option value="Administrator">Administrador</option>
                                                    <option value="Operator">Operador</option>
                                                </Form.Select>
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                    <br />
                                    <Button type="submit" variant="primary" disabled={!isValid || isSubmitting}>
                                        {isSubmitting ? "Salvando..." : "Salvar"}
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        style={{ marginLeft: 5 }}
                                        onClick={() => navigate(NAVIGATION_PATH.USERS.LISTING.ABSOLUTE)}
                                    >
                                        Voltar
                                    </Button>
                                </Form>
                            )}
                        </Formik>
                    </Card.Body>
                </Card>
            </Suspense>
        </React.Fragment>
    );
};

export default UserForm;