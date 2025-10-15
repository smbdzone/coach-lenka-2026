    import { NextResponse } from "next/server";
    import { prisma } from "@/lib/prisma";
    import bcrypt from "bcryptjs";

    export async function GET() {
    try {
        const admins = await prisma.admin.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        });

        return NextResponse.json(admins);
    } catch (error) {
        console.error("❌ Failed to fetch admins:", error);
        return NextResponse.json(
        { error: "Failed to load team members" },
        { status: 500 }
        );
    }
    }

    export async function POST(request: Request) {
    try {
        const { name, email, password, role } = await request.json();

        if (!name || !email || !password) {
        return NextResponse.json(
            { error: "All fields are required" },
            { status: 400 }
        );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newAdmin = await prisma.admin.create({
        data: {
            name,
            email,
            password: hashedPassword,
        },
        });

        return NextResponse.json(newAdmin, { status: 201 });
    } catch (error) {
        console.error("❌ Failed to add admin:", error);
        return NextResponse.json(
        { error: "Failed to add admin" },
        { status: 500 }
        );
    }
    }