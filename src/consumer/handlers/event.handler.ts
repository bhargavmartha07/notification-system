export const processEvent = async (event: any) => {
  const { eventType, payload } = event;

  switch (eventType) {
    case 'USER_SIGNUP':
      console.log(`Sending Welcome Email to: ${payload.email}`);
      // Add email service call here
      break;
    case 'ORDER_PLACED':
      console.log(`Processing Order Notification for ID: ${payload.orderId}`);
      break;
    default:
      console.log(`No handler for event type: ${eventType}`);
  }
};