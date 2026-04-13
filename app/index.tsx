import { Redirect } from 'expo-router';

export default function Index() {
  // In a real app, check auth state here
  // For now, always redirect to splash
  return <Redirect href="/(auth)/splash" />;
}
