'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { Carousel } from '@/components/senior/Carousel';
import { ReminderPopup } from '@/components/reminders/ReminderPopup';
import { getRemindersBySeniorId } from '@/lib/api';
import { Reminder } from '@/types/reminder';
import { isUpcoming } from '@/lib/dateUtils';
import { X, Pill, Clock, User, Stethoscope, Check, BadgeCheck, HeartHandshake, CircleUser } from 'lucide-react';
import Image from 'next/image';



export const medications = [
    {
        id: '1',
        name: 'Paracetamol',
        dosage: '500 mg',
        frequency: 'Twice a day',
        time: 'Morning & Night',
        prescribedBy: 'Dr. Sharma',
        status: 'pending',
    },
    {
        id: '2',
        name: 'Metformin',
        dosage: '850 mg',
        frequency: 'Once a day',
        time: 'After Breakfast',
        prescribedBy: 'Dr. Rao',
        status: 'taken',
    },
    {
        id: '3',
        name: 'Amlodipine',
        dosage: '5 mg',
        frequency: 'Once a day',
        time: 'Morning',
        prescribedBy: 'Dr. Singh',
        status: 'pending',
    },
];



export default function SeniorDashboardPage() {
    const { user, logout } = useAuth();
    const router = useRouter();

    const [reminders, setReminders] = useState<Reminder[]>([]);
    const [upcomingReminders, setUpcomingReminders] = useState<Reminder[]>([]);
    const [showReminderPopup, setShowReminderPopup] = useState(false);
    const [isOpenDropDown, setIsOpenDropDown] = useState(false)
    const [image, setImage] = useState<string>("")

    const [activeMedication, setActiveMedication] = useState<any>(null);

    useEffect(() => {
        const fetchReminders = async () => {
            if (!user) return;

            const data = await getRemindersBySeniorId(user.id);
            setReminders(data);

            const upcoming = data.filter(r => isUpcoming(r.dateTime) && !r.isCompleted);
            setUpcomingReminders(upcoming);

            if (upcoming.length > 0) {
                setShowReminderPopup(true);
            }
        };

        fetchReminders();
    }, [user]);

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <div className="min-h-screen bg-background">
            <header className="bg-primary border-b border-white/10 sticky top-0 z-40">
                <div className="w-full mx-auto px-6 py-4 flex items-center justify-between p-5!">
                    <div>
                        <h1 className="text-xl font-bold">{user?.name}</h1>
                        <p className="text-sm text-foreground-muted">Senior Portal</p>
                    </div>
                    <div className="x">


                        <div className="w-full mx-auto px-6 py-4 flex items-center justify-between p-5!">
                            <div className="relative">
                                <button
                                    onClick={() => setIsOpenDropDown(!isOpenDropDown)}
                                    className="flex items-center gap-3 p-2 cursor-pointer rounded-lg hover:bg-white/5 transition-colors"
                                >


                                    {/* Avatar */}
                                    <div className="cursor-pointer  rounded-full  from-primary to-secondary flex items-center justify-center text-sm font-bold">

                                        {
                                            image ?
                                                <div className="relative">
                                                    <Image
                                                        src={image}
                                                        alt='image-profile'
                                                        width={32}
                                                        height={32}

                                                    />    </div> :

                                                <div className="w-8 shrink-0 h-8 rounded-full flex items-center justify-center ">

                                                    <CircleUser className='w-full h-full' />
                                                </div>
                                        }

                                    </div>
                                    {/* <div className="hidden md:block text-left">
                                       <div className="text-sm font-medium">{user?.name}</div>
                                       <div className="text-xs text-foreground-muted capitalize">{user?.role}</div>
                                   </div> */}
                                    {/* <svg
                                       className={`w-4 h-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`}
                                       fill="none"
                                       stroke="currentColor"
                                       viewBox="0 0 24 24"
                                   >
                                       <path
                                           strokeLinecap="round"
                                           strokeLinejoin="round"
                                           strokeWidth={2}
                                           d="M19 9l-7 7-7-7"
                                       />
                                   </svg> */}
                                </button>

                                {/* Dropdown Menu */}
                                {isOpenDropDown && (
                                    <>
                                        <div
                                            className="fixed inset-0 z-40"
                                            onClick={() => setIsOpenDropDown(false)}
                                        />
                                        <div className="absolute top-full flex flex-col gap-5! p-4! right-0 mt-2  bg-black text-white rounded-lg shadow-xl z-50 overflow-hidden animate-scale-in w-fit">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex gap-2 items-center w-fit">
                                                    {
                                                        image ?
                                                            <div className="relative">
                                                                <Image
                                                                    src={image}
                                                                    alt='image-profile'
                                                                    width={32}
                                                                    height={32}

                                                                />    </div> :

                                                            <div className="w-8 shrink-0 h-8 rounded-full flex items-center justify-center ">

                                                                <CircleUser className='w-full h-full' />
                                                            </div>
                                                    }
                                                    <div className="flex flex-col gap-0.5 w-fit">
                                                        <div className="text-sm  font-medium">{user?.name}</div>
                                                        <div className="text-xs text-foreground-muted">{user?.email}</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={handleLogout}
                                                className="w-full cursor-pointer rounded-lg py-2  text-left text-sm transition-colors flex items-center gap-2 text-error pl-2!"
                                            >
                                                <svg
                                                    className="w-6 h-6 "
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                                    />
                                                </svg>
                                                Sign Out
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="w-full mx-auto px-6! py-8! space-y-8">
                <div className="animate-fade-in text-black">
                    <h2 className="text-3xl font-bold mb-2">
                        Welcome back, {user?.name?.split(' ')[0]}! 👋
                    </h2>
                    <p className="text-foreground-muted text-black">
                        Here's your daily wellness dashboard
                    </p>
                </div>

                <div className="animate-slide-in-up py-4!">
                    <h3 className="text-xl font-bold mb-4 text-black pb-4!">
                        Daily Wellness Tips
                    </h3>
                    <Carousel />
                </div>

                <h1 className="text-black py-2!">Upcoming Reminders</h1>

                <div
                    className="grid gap-6
                    grid-cols-1
                    sm:grid-cols-2
                    lg:grid-cols-3"
                >
                    {medications.map(med => (
                        <MedicationCard
                            key={med.id}
                            med={med as any}
                            onDetails={() => setActiveMedication(med)}
                        />
                    ))}
                </div>
            </main>

            {activeMedication && (
                <MedicationDetailsPopup
                    medication={activeMedication}
                    onClose={() => setActiveMedication(null)}
                />
            )}

            {showReminderPopup && (
                <ReminderPopup
                    reminders={upcomingReminders}
                    onClose={() => setShowReminderPopup(false)}
                />
            )}
        </div>
    );
}


interface Medication {
    id: string;
    name: string;
    dosage: string;
    frequency: string;
    time: string;
    prescribedBy: string;
    status: 'taken' | 'pending';
}

export const MedicationCard = ({
    med,
    onDetails,
}: {
    med: Medication;
    onDetails: () => void;
}) => {
    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm flex flex-col gap-2.5 justify-between p-4!">
            <div className="space-y-2 flex flex-col gap-2">
                <h3 className="text-lg font-semibold text-gray-800">{med.name}</h3>
                <p className="text-sm text-gray-600"><strong>Dosage:</strong> {med.dosage}</p>
                <p className="text-sm text-gray-600"><strong>Frequency:</strong> {med.frequency}</p>
                <p className="text-sm text-gray-600"><strong>Time:</strong> {med.time}</p>
                <p className="text-sm text-gray-500">
                    Prescribed by {med.prescribedBy}
                </p>
            </div>

            <div className="flex gap-3 mt-5 w-1/3">
                <button
                    role="button"
                    type="button"
                    onClick={onDetails}
                    className="bg-primary px-6! py-2! rounded-sm cursor-pointer w-full"
                >
                    Details
                </button>
            </div>
        </div>
    );
};



const MedicationDetailsPopup = ({
    medication,
    onClose,
}: {
    medication: Medication;
    onClose: () => void;
}) => {
    return (
        <div className="fixed inset-0 z-[999] flex flex-col gap-5 items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="relative w-full h-full md:h-auto md:max-w-2xl bg-white rounded-none md:rounded-2xl shadow-2xl p-6 md:p-8! animate-scale-in">

                {/* Close */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 p-2! cursor-pointer border border-gray-200 rounded-full hover:bg-gray-100 transition"
                >
                    <X className="w-5 h-5 text-gray-600 " />
                </button>
                <div className="flex flex-col gap-5!">

                    {/* Header */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <Pill className="text-primary" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-black">{medication.name}</h2>
                            <p className="text-sm  text-black">
                                Medication Details
                            </p>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-4 pl-2! text-gray-700 flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <Clock className="w-5 h-5 text-primary" />
                            <span>{medication.time}</span>
                        </div>

                        <div><strong>Dosage:</strong> {medication.dosage}</div>
                        <div><strong>Frequency:</strong> {medication.frequency}</div>

                        <div className="flex items-center gap-3">
                            <Stethoscope className="w-5 h-5 text-primary" />
                            <span>{medication.prescribedBy}</span>
                        </div>

                        <div className="pt-4">
                            <span className="font-semibold">Status:</span>{' '}
                            <span
                                className={
                                    medication.status === 'taken'
                                        ? 'text-green-600'
                                        : 'text-orange-500'
                                }
                            >
                                {medication.status}
                            </span>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 flex justify-end gap-3">
                        <div className="flex w-full gap-2">
                            <button role='button' type='button' className='w-1/2 bg-green-600 rounded-lg py-2! flex gap-2 items-center justify-center'>
                                <div className="p-2">

                                    <BadgeCheck />
                                </div>
                                Taken
                            </button>
                            <button role='button' type='button' className='w-1/2 bg-red-600 rounded-lg py-2! flex gap-2 items-center justify-center'>
                                <div className="p-2">

                                    <HeartHandshake />
                                </div>
                                Help
                            </button>

                        </div>
                        {/* <button
                            onClick={onClose}
                            className="px-5! py-2! rounded-lg border border-gray-200! text-black transition"
                        >
                            Close
                        </button> */}
                    </div>
                </div>
            </div>
        </div>
    );
};
