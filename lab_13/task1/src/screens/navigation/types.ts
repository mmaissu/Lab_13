export type RootStackParamList = {
    Home: undefined;
    Profile: { userId: number };
    Settings: undefined;
};
declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList {}
    }
}