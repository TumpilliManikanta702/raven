import { Button } from "@components/nativewindui/Button";
import { useColorScheme } from "@hooks/useColorScheme";
import { useState } from "react";
import { View } from "react-native";
// import { Audio } from 'expo-av';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CustomFile } from "@raven/types/common/File";

interface VoiceNoteButtonProps {
    onPick: (files: CustomFile[]) => void;
}

const VoiceNoteButton = ({ onPick }: VoiceNoteButtonProps) => {
    const { colors } = useColorScheme();
    const [recording, setRecording] = useState<any>(null);

    const startRecording = async () => {
        try {
            // Placeholder for Expo Audio recording logic
            // await Audio.requestPermissionsAsync();
            // await Audio.setAudioModeAsync({ ... });
            // const { recording } = await Audio.Recording.createAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
            // setRecording(recording);
        } catch (err) {
            console.error('Failed to start recording', err);
        }
    };

    const stopRecording = async () => {
        try {
            if (!recording) return;
            // setRecording(undefined);
            // await recording.stopAndUnloadAsync();
            // const uri = recording.getURI();
            // const file = {
            //    uri,
            //    name: `VoiceNote_${Date.now()}.m4a`,
            //    type: 'audio/m4a'
            // } as CustomFile;
            // onPick([file]);
        } catch (error) {
            console.error('Failed to stop recording', error);
        }
    };

    const toggleRecording = () => {
        if (recording) {
            stopRecording();
        } else {
            startRecording();
        }
    };

    return (
        <View className="flex flex-col gap-2 items-center justify-center">
            <Button
                size='icon'
                variant={recording ? 'destructive' : 'secondary'}
                style={{ borderRadius: '100%' }}
                className={recording ? "h-14 w-14 mb-1 bg-red-500" : "h-14 w-14 mb-1"}
                hitSlop={10}
                onPress={toggleRecording}
            >
                <MaterialCommunityIcons name="microphone" size={24} color={recording ? 'white' : colors.primary} />
            </Button>
        </View>
    );
};

export default VoiceNoteButton;
