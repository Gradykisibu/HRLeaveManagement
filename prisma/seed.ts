import { prisma } from "../src/infrastructure/database/prisma/prisma-client"

const leaveTypes  = [
    {
        code: "ANNUAL",
        name:"Annual Leave",
        description:"Leave taken for rest, recreation, or personal purposes.",
        defaultDays:0,
        isPaid:true,
    },{
        code: "SICK",
        name:"Sick Leave",
        description:"Leave taken when an employee is unable to work due to illness.",
        defaultDays:0,
        isPaid:true,
    },{
        code: "UNPAID",
        name:"Unpaid Leave",
        description:"Approved leave without salary payment.",
        defaultDays:0,
        isPaid:false,
    },{
        code: "MATERNITY",
        name:"Maternity Leave",
        description:"Leave associated with childbirth and maternity.",
        defaultDays:0,
        isPaid:true,
    },{
        code: "PATERNITY",
        name:"Paternity Leave",
        description:"Leave associated with the birth of a child.",
        defaultDays:0,
        isPaid:true,
    },{
        code: "COMPASSIONATE",
        name:"Compassionate Leave",
        description:"Leave for qualifying family or personal emergencies.",
        defaultDays:0,
        isPaid:true,
    }
]

async function main(){
    console.log("Starting leave type seeds...")

    for(const leaveType of leaveTypes){
        await prisma.leaveType.upsert({
            where: {
                code: leaveType.code,
            },
            update:{
                name:leaveType.name,
                description:leaveType.description,
                defaultDays:leaveType.defaultDays,
                isPaid:leaveType.isPaid,
                isActive: true,
            },
            create:{
                ...leaveType,
                isActive:true
            }
        })

        console.log(`Seeded: ${leaveType.name}`)
    }

    console.log("Leave types seeding completed")
}

main().catch((error) => {
    console.log("Error seeding leave types:", error);
    process.exitCode = 1
}).finally(async () => {
    await prisma.$disconnect();
});