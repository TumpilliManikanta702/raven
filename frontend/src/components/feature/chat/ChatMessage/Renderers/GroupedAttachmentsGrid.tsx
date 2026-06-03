import { Message } from '../../../../../../../types/Messaging/Message'
import { UserFields } from '@/utils/users/UserListProvider'
import { ImageMessageBlock } from './ImageMessage'
import { FileMessageBlock } from './FileMessage'
import { GroupedAttachmentsGallery } from './GroupedAttachmentsGallery'
import { Box } from '@radix-ui/themes'
import { memo, useState, type MouseEvent } from 'react'
import clsx from 'clsx'
import { getFileName, isVoiceNoteFile } from '@/utils/operations'

type Props = {
    attachments: Message[]
    user?: UserFields
}

const VISIBLE_IN_GRID = 4

/** WhatsApp-style tile layouts */
function getGridClass(count: number) {
    if (count === 2) return 'grid-cols-2 grid-rows-1 h-[220px]'
    if (count === 3) return 'grid-cols-2 grid-rows-2 h-[280px]'
    if (count >= 4) return 'grid-cols-2 grid-rows-2 h-[280px]'
    return 'grid-cols-1'
}

function getTileClass(count: number, index: number) {
    if (count === 2) return ''
    if (count === 3) {
        if (index === 0) return 'row-span-2 h-full'
        return 'h-full'
    }
    if (count >= 4) return 'h-full'
    return ''
}

export const GroupedAttachmentsGrid = memo(({ attachments, user }: Props) => {
    const count = attachments.length
    const [galleryOpen, setGalleryOpen] = useState(false)
    const hiddenCount = Math.max(0, count - VISIBLE_IN_GRID)

    const renderTile = (attachment: Message, index: number, showMoreOverlay: boolean) => {
        const isImage = attachment.message_type === 'Image'
        const fileLabel = attachment.file ? getFileName(attachment.file) : ''
        const isVoice = attachment.message_type === 'File' && isVoiceNoteFile(fileLabel)

        return (
            <Box
                key={attachment.name}
                className={clsx(
                    'relative overflow-hidden bg-gray-4 dark:bg-gray-6 min-h-0',
                    getTileClass(count, index)
                )}
            >
                <Box
                    className={clsx(
                        'absolute inset-0',
                        showMoreOverlay && '[&_*]:pointer-events-none'
                    )}
                >
                    {isImage ? (
                        <ImageMessageBlock
                            message={attachment as Message & { message_type: 'Image' }}
                            user={user}
                            compact
                        />
                    ) : (
                        <FileMessageBlock
                            message={attachment as Message & { message_type: 'File' }}
                            user={user}
                            isVoiceNote={isVoice}
                        />
                    )}
                </Box>
                {showMoreOverlay && (
                    <button
                        type="button"
                        aria-label={`Show ${count - 3} more attachments`}
                        className="absolute inset-0 z-[60] flex items-center justify-center bg-black/60 text-white text-2xl font-semibold cursor-pointer hover:bg-black/70 transition-colors border-0"
                        onClick={(e: MouseEvent) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setGalleryOpen(true)
                        }}
                    >
                        +{count - 3}
                    </button>
                )}
            </Box>
        )
    }

    if (count === 1) {
        const attachment = attachments[0]
        if (attachment.message_type === 'Image') {
            return (
                <ImageMessageBlock
                    message={attachment as Message & { message_type: 'Image' }}
                    user={user}
                />
            )
        }
        const fileLabel = attachment.file ? getFileName(attachment.file) : ''
        return (
            <FileMessageBlock
                message={attachment as Message & { message_type: 'File' }}
                user={user}
                isVoiceNote={isVoiceNoteFile(fileLabel)}
            />
        )
    }

    return (
        <>
            <Box
                className={clsx(
                    'grid gap-0.5 w-full max-w-[min(100%,360px)] rounded-lg overflow-hidden',
                    getGridClass(Math.min(count, VISIBLE_IN_GRID))
                )}
            >
                {attachments.slice(0, VISIBLE_IN_GRID).map((attachment, index) =>
                    renderTile(
                        attachment,
                        index,
                        hiddenCount > 0 && index === VISIBLE_IN_GRID - 1
                    )
                )}
            </Box>

            <GroupedAttachmentsGallery
                open={galleryOpen}
                onOpenChange={setGalleryOpen}
                attachments={attachments}
                user={user}
            />
        </>
    )
})

GroupedAttachmentsGrid.displayName = 'GroupedAttachmentsGrid'
