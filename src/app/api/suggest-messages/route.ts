import dbConnect from "@/lib/dbConnect";

export async function GET(request: Request) {
  await dbConnect();

  try {
    const messages = [
      "Hey there! Just wanted to say hi.",
      "I really like your profile!",
      "Would you like to connect?",
      "Your content is amazing!",
      "Looking forward to chatting with you!",
      "Your profile is very inspiring!",
      "I love your posts!",
      "You seem like a great person to talk to!",
      "Let's connect and share ideas!",
      "Your profile is very engaging!",
      "Your posts are very insightful!",
      "Your profile is very unique!",
      "Your profile is very interesting!",
    ];

    // Shuffle array
    const shuffled = messages.sort(() => 0.5 - Math.random());

    // Take first 3
    const randomThree = shuffled.slice(0, 3);

    return Response.json({ messages: randomThree }, {
      status: 200,
    });
  } catch (error) {
    console.error("Error in getting suggested messages", error);
    return Response.json(
      { message: "Error in getting suggested messages" },
      { status: 500 },
    );
  }
}