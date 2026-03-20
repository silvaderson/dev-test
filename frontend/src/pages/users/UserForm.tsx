import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router-dom";
import { NAVIGATION_PATH } from "@/constants";
import { User } from "@/types/api/User";
import { TextFormFieldType } from "@/components/form/TextFormField/TextFormFieldType";
import { TextFormField } from "@/components/form/TextFormField/TextFormField";
import Loader from "@/components/Loader";
import { toastr } from "@/utils/toastr";
import UserService from "@/services/UserService";
import { handlePhoneNumberChange } from "@/helpers/handlePhoneNumberChange";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ReactQueryKeys } from "@/constants/ReactQueryKeys";
import yup from "@/utils/yup";
import React, { Suspense } from "react";
import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { Formik } from "formik";
import { userProfileOptions } from '@/types/api/enums/UserProfile'

const INITIAL_VALUES: User = {
    username: "",
    profile: "",
    password: ""
}

const schemaValidation = yup.object().shape({
    username: yup.string().required("Nome é obrigatório"),
    password: yup
        .string()
        .min(6, "Senha deve ter no mínimo 6 dígitos")
        .notRequired()
});

const UserForm = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const isEdit = !!id;
    const { data } = useSuspenseQuery<User>({
        queryKey: [ReactQueryKeys.USER, id],
        staleTime: 0,
        gcTime: 0,
        meta: {
            fetchFn: async () => {
                if (isEdit) {
                    return await UserService.getById(id);
                }
                return INITIAL_VALUES;
            },
        },
    });

    async function onSubmit(values: User) {
        try {
            const UserToSave: User = {
                ...values,
            };

            if (isEdit) {
                await UserService.update(id, UserToSave);
                toastr({ title: "Usuário atualizado com sucesso", icon: "success" });
            } else {
                await UserService.create(UserToSave);
                toastr({ title: "Usuário criado com sucesso", icon: "success" });
            }

            navigate(NAVIGATION_PATH.USERS.LISTING.ABSOLUTE);
        } catch (err: any) {
            toastr({ title: "Erro", text: err.message, icon: "error" });
        }
    }

    const title = isEdit ? "Editar Usuário" : "Novo Usuário";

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
                            validationSchema={schemaValidation}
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
                                        <Col md={4}>
                                            <TextFormField
                                                componentType={TextFormFieldType.INPUT}
                                                name="username"
                                                label="Nome"
                                                required
                                                placeholder="Nome"
                                                handleBlur={handleBlur}
                                                handleChange={handleChange}
                                                value={values.username}
                                                formikError={errors.username}
                                            />
                                        </Col>
                                        <Col md={4}>
                                            <Form.Group>
                                                <Form.Label>Perfil</Form.Label>

                                                <Form.Select
                                                    name="profile"
                                                    value={values.profile?.toString() || ""}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    style={{ height: "40px", marginBottom: "20px" }}
                                                >
                                                    <option value="">Selecione...</option>
                                                    {userProfileOptions().map(opt => (
                                                        <option key={opt.id} value={opt.name}>
                                                            {opt.name}
                                                        </option>
                                                    ))}
                                                </Form.Select>
                                            </Form.Group>
                                        </Col>
                                        <Col md={4}>
                                            <TextFormField
                                                componentType={TextFormFieldType.INPUT}
                                                name="password"
                                                label="Senha"
                                                placeholder="Digite a senha"
                                                handleBlur={handleBlur}
                                                handleChange={handleChange}
                                                value={values.password}
                                                formikError={errors.password}
                                            />
                                        </Col>
                                    </Row>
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