// إعدادات Remotion لتجربة tech-news. المواصفات نفس خط الإنتاج: H.264 yuv420p، AAC، 1080×1920، 30fps.
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setCrf(16);
Config.setAudioCodec("aac");
Config.setAudioBitrate("192k");
Config.setOverwriteOutput(true);
