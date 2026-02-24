-- 1. ユーザーのダミーデータ (架空の5人。全員サークル員として登録)
INSERT INTO users (id, discord_id, name, ki, is_circle_member) VALUES
  ('11111111-1111-1111-1111-111111111111', 'discord_user_taro', '山田太郎', 20, true),
  ('22222222-2222-2222-2222-222222222222', 'discord_user_jiro', '佐藤次郎', 21, true),
  ('33333333-3333-3333-3333-333333333333', 'discord_user_hana', '鈴木花子', 21, true),
  ('44444444-4444-4444-4444-444444444444', 'discord_user_ken', '高橋健太', 22, true),
  ('55555555-5555-5555-5555-555555555555', 'discord_user_yumi', '伊藤由美', 23, true);

-- 2. ライブのダミーデータ
INSERT INTO lives (id, name, date) VALUES
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '2026年 新歓ライブ', '2026-04-15'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '2026年 夏合宿ライブ', '2026-08-20'),
  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', '2026年 学祭ライブ', '2026-11-03');

-- 3. バンドのダミーデータ
INSERT INTO bands (id, live_id, program_number, band_name, media_url, songs) VALUES
  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 1, 'アジカンコピー', 'https://youtube.com/example1', 'リライト, ソラニン'),
  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 2, 'エルレコピー', 'https://youtube.com/example2', 'Supernova, Make A Wish'),
  ('ffffffff-ffff-ffff-ffff-ffffffffffff', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 1, 'ヨルシカコピー', 'https://youtube.com/example3', 'ただ君に晴れ, だから僕は音楽を辞めた'),
  ('10101010-1010-1010-1010-101010101010', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 1, 'BUMPコピー', NULL, '天体観測, カルマ');

-- 4. バンドメンバーの繋がりデータ
INSERT INTO band_members (id, band_id, user_id, part) VALUES
  (gen_random_uuid(), 'cccccccc-cccc-cccc-cccc-cccccccccccc', '11111111-1111-1111-1111-111111111111', 'Vo/Gt'), 
  (gen_random_uuid(), 'cccccccc-cccc-cccc-cccc-cccccccccccc', '22222222-2222-2222-2222-222222222222', 'Ba'),    
  (gen_random_uuid(), 'cccccccc-cccc-cccc-cccc-cccccccccccc', '44444444-4444-4444-4444-444444444444', 'Dr'),    
  (gen_random_uuid(), 'dddddddd-dddd-dddd-dddd-dddddddddddd', '33333333-3333-3333-3333-333333333333', 'Dr'),    
  (gen_random_uuid(), 'dddddddd-dddd-dddd-dddd-dddddddddddd', '11111111-1111-1111-1111-111111111111', 'Gt'),
  (gen_random_uuid(), 'ffffffff-ffff-ffff-ffff-ffffffffffff', '55555555-5555-5555-5555-555555555555', 'Vo'),
  (gen_random_uuid(), 'ffffffff-ffff-ffff-ffff-ffffffffffff', '22222222-2222-2222-2222-222222222222', 'Gt'),
  (gen_random_uuid(), '10101010-1010-1010-1010-101010101010', '11111111-1111-1111-1111-111111111111', 'Vo/Gt'),
  (gen_random_uuid(), '10101010-1010-1010-1010-101010101010', '33333333-3333-3333-3333-333333333333', 'Ba');       

-- 5. コメントのダミーデータ
INSERT INTO comments (id, band_id, user_id, content) VALUES
  (gen_random_uuid(), 'cccccccc-cccc-cccc-cccc-cccccccccccc', '33333333-3333-3333-3333-333333333333', 'ギターの音作り最高でした！'),
  (gen_random_uuid(), 'dddddddd-dddd-dddd-dddd-dddddddddddd', '22222222-2222-2222-2222-222222222222', 'ドラムの安定感がエグい。'),
  (gen_random_uuid(), 'ffffffff-ffff-ffff-ffff-ffffffffffff', '11111111-1111-1111-1111-111111111111', 'ボーカルめっちゃ透き通ってた！');
