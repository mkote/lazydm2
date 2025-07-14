import vine from '@vinejs/vine'

export const gameSessionValidator = vine.compile(
  vine.object({
    title: vine.string().trim().minLength(1).maxLength(255),
    sessionNumber: vine.number().min(1),
    summary: vine.string().trim().optional(),
    artwork: vine.string().url().optional(),
    campaignId: vine.number().min(1),
  })
)
