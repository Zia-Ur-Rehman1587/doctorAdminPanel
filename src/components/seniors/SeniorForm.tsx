'use client';

import React, { useEffect, useState } from 'react';
import { Senior, SeniorFormData } from '@/types/senior';
import { AdminLayout } from '../layout/AdminLayout';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import PhoneNumberInput from '../../../components/reusable/PhoneInput';

interface SeniorFormProps {
    id?: string;
    mode?: string
}


const SeniorSchema = Yup.object().shape({
    name: Yup.string().required('Full name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
    phone: Yup.string().required('Phone number is required'),
    address: Yup.string().required('Address is required'),
    dateOfBirth: Yup.string().required('Date of birth is required'),
    emergencyContact: Yup.string().required('Emergency contact is required'),
    emergencyPhone: Yup.string().required('Emergency phone is required'),
});


const baseInput =
    'input text-black! border-2! border-gray-400! rounded-lg transition-all focus:outline-none';

const getInputClass = (error?: string, touched?: boolean) =>
    `${baseInput} ${error && touched
        ? 'border-red-500 focus:border-red-500'
        : 'border-black/80! focus:border-black'
    }`;

export const SeniorForm: React.FC<SeniorFormProps> = ({ id, mode }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        dateOfBirth: '',
        medicalInfo: '',
        emergencyContact: '',
        emergencyPhone: ''
    })




    // call the get api by id to for the edit mode to set the initical values while editing 
    const getInitialValues = () => {
        try {

        } catch (error) {

        }
    }

    // addd get and post api here to edit the user on modebase 
    const handleSubmit = () => {
        try {

        } catch (error) {

        }
    }
    return (
        <AdminLayout>
            <div className="flex items-center justify-center z-50 p-4">
                <div className="rounded-2xl w-full animate-scale-in p-5! text-black">
                    <div className="sticky top-0 p-6">
                        <h2 className="text-2xl font-bold">
                            {/* {senior ? 'Edit Senior' : 'Add New Senior'} */}
                        </h2>
                    </div>

                    <Formik
                        initialValues={formData}
                        validationSchema={SeniorSchema}
                        enableReinitialize
                        onSubmit={handleSubmit}
                    >
                        {({ errors, touched, setFieldValue }) => (
                            <Form className="p-6 space-y-4 h-full">
                                {/* Row 1 */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    <div className="flex flex-col gap-2 p-2!">
                                        <label className="text-sm font-medium">Full Name <span className='text-red-500'>*</span></label>
                                        <Field
                                            name="name"
                                            className={getInputClass(errors.name, touched.name)}
                                            placeholder="John Doe"
                                        />
                                        <ErrorMessage name="name" component="p" className="text-red-500 text-xs" />
                                    </div>

                                    <div className="flex flex-col gap-2 p-2!">
                                        <label className="text-sm font-medium">Email <span className='text-red-500'>*</span></label>
                                        <Field
                                            type="email"
                                            name="email"
                                            className={getInputClass(errors.email, touched.email)}
                                            placeholder="john@example.com"
                                        />
                                        <ErrorMessage name="email" component="p" className="text-red-500 text-xs" />
                                    </div>

                                    <div className="flex flex-col gap-2 p-2!">
                                        <label className="text-sm font-medium">Password <span className='text-red-500'>*</span></label>
                                        <Field
                                            type="password"
                                            name="password"
                                            className={`${getInputClass(errors.password, touched.password)} placeholder:text-lg! font-semibold!`}
                                            placeholder="........"
                                        />
                                        <ErrorMessage name="password" component="p" className="text-red-500 text-xs" />
                                    </div>

                                    <div className="flex flex-col gap-2 p-2!">
                                        <label className="text-sm font-medium">Phone <span className='text-red-500'>*</span></label>
                                        <PhoneNumberInput
                                            value={formData.phone}
                                            onChange={(value: string) => {
                                                console.log(value, 'value')
                                                setFieldValue('phone', value);
                                            }}
                                            className="!py-6 focus:!ring-primary"
                                        />
                                        <ErrorMessage name="phone" component="p" className="text-red-500 text-xs" />
                                    </div>

                                    <div className="flex flex-col gap-2 p-2!">
                                        <label className="text-sm font-medium">Date of Birth <span className='text-red-500'>*</span></label>
                                        <Field
                                            type="date"
                                            name="dateOfBirth"
                                            className={getInputClass(errors.dateOfBirth, touched.dateOfBirth)}
                                        />
                                        <ErrorMessage name="dateOfBirth" component="p" className="text-red-500 text-xs" />
                                    </div>
                                </div>

                                {/* Address */}
                                <div className="flex flex-col gap-2 p-2!">
                                    <label className="text-sm font-medium">Address <span className='text-red-500'>*</span></label>
                                    <Field
                                        name="address"
                                        className={getInputClass(errors.address, touched.address)}
                                        placeholder="123 Main St, City, State ZIP"
                                    />
                                    <ErrorMessage name="address" component="p" className="text-red-500 text-xs" />
                                </div>

                                {/* Medical Info */}
                                <div className="flex flex-col gap-2 p-2!">
                                    <label className="text-sm font-medium">Medical Information</label>
                                    <Field
                                        as="textarea"
                                        name="medicalInfo"
                                        rows={3}
                                        className={`${baseInput} border-black/40 focus:border-black resize-none`}
                                        placeholder="Allergies, medications, conditions..."
                                    />
                                </div>

                                {/* Emergency */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    <div className="flex flex-col gap-2 p-2!">
                                        <label className="text-sm font-medium">Emergency Contact <span className='text-red-500'>*</span></label>
                                        <Field
                                            name="emergencyContact"
                                            className={getInputClass(
                                                errors.emergencyContact,
                                                touched.emergencyContact
                                            )}
                                            placeholder="Jane Doe (Daughter)"
                                        />
                                        <ErrorMessage
                                            name="emergencyContact"
                                            component="p"
                                            className="text-red-500 text-xs"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2 p-2!">
                                        <label className="text-sm font-medium">Emergency Phone <span className='text-red-500'>*</span></label>
                                        <Field
                                            name="emergencyPhone"
                                            className={getInputClass(
                                                errors.emergencyPhone,
                                                touched.emergencyPhone
                                            )}
                                            placeholder="+1 234-567-8901"
                                        />
                                        <ErrorMessage
                                            name="emergencyPhone"
                                            component="p"
                                            className="text-red-500 text-xs"
                                        />
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3 pt-2! justify-end">
                                    <button
                                        type="submit"
                                        className="bg-primary  py-2! px-6! rounded-lg text-white cursor-pointer"
                                    >
                                        {mode === 'edit' ? 'Update Senior' : 'Create Senior'}
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </AdminLayout>
    );
};
