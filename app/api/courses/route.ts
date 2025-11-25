import courses from "@/app/data/courses.json";
import { NextResponse } from "next/server";


export function GET() {
    const data = courses;
    return NextResponse.json({ status: true, data, message: "Courses fetched successfully", code: 200 }, { status: 200 })
}