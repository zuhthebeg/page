-- FanTrack: VoiceMatch landing pages. Video IDs and titles checked via YouTube oEmbed.
INSERT OR IGNORE INTO celebrities(id,name_ko,name_en,name_tw,kind,gender,created_at,updated_at) VALUES
('fish_leong','양정여','Fish Leong','梁靜茹','person','F',unixepoch(),unixepoch()),
('stefanie_sun','손연자','Stefanie Sun','孫燕姿','person','F',unixepoch(),unixepoch());
UPDATE celebrities SET group_name='SEVENTEEN',updated_at=unixepoch() WHERE id='dk_svt' AND group_name IS NULL;
UPDATE celebrities SET group_name='TWICE',updated_at=unixepoch() WHERE id='chaeyoung' AND group_name IS NULL;
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-sqBU8XyMgoc','暖暖','暖暖','暖暖','youtube','YouTube',2006,'https://www.youtube.com/watch?v=sqBU8XyMgoc','https://www.youtube.com/watch?v=sqBU8XyMgoc',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-sqBU8XyMgoc','fish_leong','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-bfyWvRH5V1c','L.I.E','L.I.E','L.I.E','youtube','YouTube',NULL,'https://www.youtube.com/watch?v=bfyWvRH5V1c','https://www.youtube.com/watch?v=bfyWvRH5V1c',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-bfyWvRH5V1c','fish_leong','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-K3o6SfwZq_w','如果有一天','如果有一天','如果有一天','youtube','YouTube',NULL,'https://www.youtube.com/watch?v=K3o6SfwZq_w','https://www.youtube.com/watch?v=K3o6SfwZq_w',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-K3o6SfwZq_w','fish_leong','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-xBXAv3WLIGQ','寧夏','寧夏','寧夏','youtube','YouTube',NULL,'https://www.youtube.com/watch?v=xBXAv3WLIGQ','https://www.youtube.com/watch?v=xBXAv3WLIGQ',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-xBXAv3WLIGQ','fish_leong','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-lBNYpPmjH8M','分手快樂 (獨唱版)','分手快樂 (獨唱版)','分手快樂 (獨唱版)','youtube','YouTube',NULL,'https://www.youtube.com/watch?v=lBNYpPmjH8M','https://www.youtube.com/watch?v=lBNYpPmjH8M',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-lBNYpPmjH8M','fish_leong','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-1095245171','親親','親親','親親','album','Apple Music',2006,'https://music.apple.com/us/album/%E8%A6%AA%E8%A6%AA/1095245171','https://music.apple.com/us/album/%E8%A6%AA%E8%A6%AA/1095245171',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-1095245171','fish_leong','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-m4nu_F_9dWU','遇見','遇見','遇見','youtube','YouTube',NULL,'https://www.youtube.com/watch?v=m4nu_F_9dWU','https://www.youtube.com/watch?v=m4nu_F_9dWU',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-m4nu_F_9dWU','stefanie_sun','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-eB38e3ZC5JQ','Stefanie','Stefanie','Stefanie','youtube','YouTube',NULL,'https://www.youtube.com/watch?v=eB38e3ZC5JQ','https://www.youtube.com/watch?v=eB38e3ZC5JQ',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-eB38e3ZC5JQ','stefanie_sun','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-3Xj6QoLmoF0','我懷念的','我懷念的','我懷念的','youtube','YouTube',2007,'https://www.youtube.com/watch?v=3Xj6QoLmoF0','https://www.youtube.com/watch?v=3Xj6QoLmoF0',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-3Xj6QoLmoF0','stefanie_sun','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-Y5YzqKMcvDw','RADIO','RADIO','RADIO','youtube','YouTube',NULL,'https://www.youtube.com/watch?v=Y5YzqKMcvDw','https://www.youtube.com/watch?v=Y5YzqKMcvDw',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-Y5YzqKMcvDw','stefanie_sun','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-1YImMNT8ghE','太陽底下','太陽底下','太陽底下','youtube','YouTube',NULL,'https://www.youtube.com/watch?v=1YImMNT8ghE','https://www.youtube.com/watch?v=1YImMNT8ghE',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-1YImMNT8ghE','stefanie_sun','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-905226289','逆光','逆光','逆光','album','Apple Music',2007,'https://music.apple.com/us/album/%E9%80%86%E5%85%89/905226289','https://music.apple.com/us/album/%E9%80%86%E5%85%89/905226289',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-905226289','stefanie_sun','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-SNxwovcn56A','너인데','너인데','너인데','youtube','YouTube',NULL,'https://www.youtube.com/watch?v=SNxwovcn56A','https://www.youtube.com/watch?v=SNxwovcn56A',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-SNxwovcn56A','dk_svt','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-iaTBHqk_KLA','지는 법은 배운 적이 없으니까','지는 법은 배운 적이 없으니까','지는 법은 배운 적이 없으니까','youtube','YouTube',NULL,'https://www.youtube.com/watch?v=iaTBHqk_KLA','https://www.youtube.com/watch?v=iaTBHqk_KLA',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-iaTBHqk_KLA','dk_svt','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-sN2ypC3Bdyc','단발머리 · 웰컴투 삼달리 OST','Short Hair · Welcome to Samdal-ri OST','Short Hair · 歡迎回到三達里 OST','youtube','YouTube',2023,'https://www.youtube.com/watch?v=sN2ypC3Bdyc','https://www.youtube.com/watch?v=sN2ypC3Bdyc',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-sN2ypC3Bdyc','dk_svt','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-tl2luF-JRlU','SHOOT (Firecracker)','SHOOT (Firecracker)','SHOOT (Firecracker)','youtube','YouTube',2025,'https://www.youtube.com/watch?v=tl2luF-JRlU','https://www.youtube.com/watch?v=tl2luF-JRlU',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-tl2luF-JRlU','chaeyoung','artist');
INSERT OR IGNORE INTO content_units(id,title,title_localized_en,title_localized_tw,type,platform,year,external_link,source_note,created_at,updated_at)
VALUES ('ft34933-1832584198','LIL FANTASY vol.1','LIL FANTASY vol.1','LIL FANTASY vol.1','album','Apple Music',2025,'https://music.apple.com/us/album/lil-fantasy-vol-1/1832584198','https://music.apple.com/us/album/lil-fantasy-vol-1/1832584198',unixepoch(),unixepoch());
INSERT OR IGNORE INTO content_celebrity(content_id,celebrity_id,role) VALUES ('ft34933-1832584198','chaeyoung','artist');
