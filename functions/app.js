exports.lambdaHandler = async (event) => {
  console.log("Received event:", JSON.stringify(event, null, 2));

  const field = event.field || event.fieldName;

  switch (field) {
    case "hello":
      return "Hello from GraphQL Lambda 👋";

    case "getUser":
      const { id } = event.arguments;
      return { id, name: "Ahmed", email: "ahmed@example.com" };

    case "getAllUsers":
      return [
        { id: "1", name: "Ali", email: "ali@example.com" },
        { id: "2", name: "Sara", email: "sara@example.com" },
      ];

    case "getPosts":
      return [
        { id: "1", title: "GraphQL Basics", content: "Learn GraphQL step by step" },
        { id: "2", title: "AWS AppSync", content: "How to build scalable APIs" },
      ];

    default:
      throw new Error(`Unknown field: ${field}`);
  }
};
