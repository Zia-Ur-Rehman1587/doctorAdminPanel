'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { seniors } from '@/lib/api';
import { Senior } from '@/types/senior';

import '@mantine/core/styles.layer.css';
import 'mantine-datatable/styles.layer.css';
import { DataTable } from 'mantine-datatable';
import './layout.css'
import SelectField from '../../../components/reusable/SelectInput';
import { Edit, Trash } from 'lucide-react';
const options = [
    { value: 'Margaret Johnson', label: 'Margaret Johnson' },
    { value: 'Robert Williams', label: 'Robert Williams' },
    { value: 'Dorothy Martinez', label: 'Dorothy Martinez' },
];
export default function SeniorsPage() {
    const { push } = useRouter();

    const [seniorsRecords, setSeniorsRecords] = useState<Senior[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectFilterValue, setSelectFilterValue] = useState<string>('');
    const [idOfItemToDelete, setIdOfItemToDelete] = useState<string>('');
    console.log('deleteMe', idOfItemToDelete)
    const getRecordsOfSeniors = async () => {
        try {
            //    integrateg api here
            setSeniorsRecords(seniors);
        } catch (error) {
            console.error('Failed to fetch seniors', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getRecordsOfSeniors();
    }, []);
    const filteredRecords = useMemo(() => {
        const search = searchTerm.trim().toLowerCase();
        const select = selectFilterValue?.trim().toLowerCase();

        return seniorsRecords.filter((senior) => {
            const matchesSearch =
                !search ||
                senior.name?.toLowerCase().includes(search) ||
                senior.email?.toLowerCase().includes(search);

            const matchesSelect =
                !select ||
                senior.name?.toLowerCase().includes(select);
            return matchesSearch && matchesSelect;
        });
    }, [searchTerm, selectFilterValue, seniorsRecords]);


    return (
        <AdminLayout>
            <div className="space-y-6 flex flex-col gap-6">
                {/* Page Header */}
                <div className="flex items-center justify-between animate-fade-in">
                    <div className="text-black">
                        <h2 className="text-3xl font-bold mb-2">Seniors Management</h2>
                        <p className="text-foreground-muted">
                            Manage senior profiles and assign alerts
                        </p>
                    </div>

                    <button
                        onClick={() => push('/seniors/create-senior?mode=create')}
                        className="bg-white text-black border border-gray-200 px-4! py-2! rounded-lg flex items-center gap-2 cursor-pointer hover:bg-primary hover:text-white transition-colors duration-300"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 4v16m8-8H4"
                            />
                        </svg>
                        Add Senior
                    </button>
                </div>

                {/* Search Bar */}
                <div className="flex w-full justify-end gap-2">
                    <div className='relative'>
                        <SelectField value={selectFilterValue} name='select-filter' label='' onChange={(value) => {
                            console.log(value)
                            setSelectFilterValue(value)
                        }} options={options} />
                    </div>
                    <div className="bg-white border border-gray-200 px-4! py-2! w-1/4 rounded-lg text-black animate-slide-in-up">
                        <div className="flex items-center gap-3">
                            <svg
                                className="w-5 h-5 text-foreground-muted"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                            <input
                                type="text"
                                placeholder="Search seniors by name or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="flex-1 bg-transparent outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Seniors Data Table */}
                <div className="w-full h-full">
                    <DataTable
                        records={filteredRecords}
                        fetching={loading}
                        withTableBorder
                        withColumnBorders
                        striped
                        highlightOnHover
                        borderRadius="sm"
                        noRecordsText={'No Seniors Found'}
                        minHeight={200}

                        columns={[
                            {
                                accessor: 'id',
                                title: 'Sr.No',
                            },
                            { accessor: 'name', title: 'Name' },
                            { accessor: 'email', title: 'Email' },
                            { accessor: 'phone', title: 'Phone' },
                            { accessor: 'address', title: 'Address' },
                            { accessor: 'dateOfBirth', title: 'DOB' },
                            { accessor: 'medicalInfo', title: 'Medical Info' },
                            { accessor: 'emergencyContact', title: 'Emergency Contact' },
                            { accessor: 'emergencyPhone', title: 'Emergency Phone' },
                            { accessor: 'status', title: 'Status' },
                            {
                                accessor: 'action', title: 'Actions', render: (record: any) => {
                                    return <div className='flex gap-2'>
                                        <Edit className='w-4 h-4 cursor-pointer' onClick={() => {
                                            console.log(record.id, 'clicked')
                                            push(`/seniors/create-senior?mode=edit&id=${record?.id}`)
                                        }} />

                                        <Trash className='w-4 h-4 cursor-pointer text-red-500' onClick={() => {
                                            console.log(record.id, 'clicked')
                                            setIdOfItemToDelete(record.id)
                                        }} />
                                    </div>

                                }
                            },
                        ]}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
