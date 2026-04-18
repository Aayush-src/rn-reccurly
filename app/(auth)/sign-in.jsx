import { Link } from 'expo-router';
import { Text, View } from 'react-native';


const SignIn = () => {
    return (
        <View>
            <Text className="mb-4 color-foreground">Log in to your account</Text>
            <Link href="/(auth)/sign-up">SignUp</Link>
        </View>

    )
}

export default SignIn;