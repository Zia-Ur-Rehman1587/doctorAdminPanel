import React from 'react'
import { SeniorForm } from '@/components/seniors/SeniorForm'

const page = async ({ searchParams }: { searchParams: Promise<{ [key: string]: string | undefined }> }) => {
    const { mode, id } = await searchParams
    console.log('mode', mode,'id',id)
    return (
        <SeniorForm id={id} mode={mode} />
    )
}

export default page