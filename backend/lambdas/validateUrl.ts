const YOUTUBE_HOSTS = ["youtube.com", "www.youtube.com", "youtu.be"];

export const handler = async (event: any) => {
  const { youtubeUrl } = event;
  try {
    const parsed = new URL(youtubeUrl);
    const isValid = YOUTUBE_HOSTS.some((host) => parsed.host === host);

    if (!isValid) {
      return { valid: false, message: "Dominio nao permitido." };
    }

    return { valid: true };
  } catch (error) {
    return { valid: false, message: "URL invalida." };
  }
};
