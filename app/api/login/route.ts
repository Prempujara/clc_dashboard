import { NextResponse } from "next/server";

export async function POST(req: Request) {

  try {

    const body = await req.json();

    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbzdfS6ALSAr-IrWh5m2sAcQd7zZ6wtcPB_TWeK-KK8WZTKVerfNm9K0v5LeDK2jDc8g/exec",
      {
        method: "POST",

        headers: {
          "Content-Type": "text/plain",
        },

        body: JSON.stringify({
          email: body.email,
          password: body.password,
        }),
      }
    );

    const text = await response.text();

    const data = JSON.parse(text);

    return NextResponse.json(data);

  } catch (error) {

    console.log(error);

    return NextResponse.json({
      success: false,
      error: String(error),
    });

  }

}