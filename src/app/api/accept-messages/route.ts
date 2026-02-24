import dbConnect from "@/lib/dbConnect";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import UserModel from "@/models/user.model";

export async function POST(request: Request) {
  await dbConnect();

  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return new Response(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
    });
  }

  const user = session?.user;
  const userId = user._id;
  const { acceptMessages } = await request.json();

  try {
    const updatedUser = await UserModel.findByIdAndUpdate(
        userId,
         { isAcceptingMessages: acceptMessages },
         { new: true }
    )

    if (!updatedUser) {
        return Response.json(
            {
                success: false,
                message: "User not found",
            },
            { status: 404 }
        );
    }

    return Response.json(
        {
            success: true,
            message: "Message acceptance status updated successfully",
            updatedUser
        },
        { status: 200 }
    )
  } catch (error) {
    console.error("Error in accepting messages", error);
    return Response.json(
      {
        success: false,
        message: "Error in accepting messages",
      },
      { status: 500 }
    );
  }

}


export async function GET(request: Request) {
    await dbConnect();
    
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return new Response(JSON.stringify({ message: "Unauthorized" }), {
        status: 401,
      });
    }

    const user = session?.user;
    const userId = user._id;

    try {
      const foundUser = await UserModel.findById(userId);

      if (!foundUser) {
        return Response.json(
          {
            success: false,
            message: "User not found",
          },
          { status: 404 }
        );
      }

      return Response.json(
        { 
          success: true,
          isAcceptingMessages: foundUser.isAcceptingMessages,
        },
        { status: 200 }
      );
    } catch (error) {
      console.error("Error in getting message acceptance status", error);
      return Response.json(
        {
          success: false,
          message: "Error in getting message acceptance status",
        },
        { status: 500 }
      );
    }
  }
