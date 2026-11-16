# -*- coding: utf-8 -*-
# Footer.jsx の更新
with open('src/components/Footer.jsx', 'r', encoding='utf-8') as f:
    fc = f.read()

fc = fc.replace('建設業許可：埼玉県知事 許可（般）第60650号', '建設業許可：埼玉県知事 許可（般-8）第60650号')
fc = fc.replace('宅地建物取引業者免許：埼玉県知事 (2) 第22198号', '宅地建物取引業者免許：埼玉県知事 (3) 第22198号')

with open('src/components/Footer.jsx', 'w', encoding='utf-8') as f:
    f.write(fc)

# CompanyInfoModal.jsx の更新
with open('src/components/CompanyInfoModal.jsx', 'r', encoding='utf-8') as f:
    cc = f.read()

cc = cc.replace('建設業許可：埼玉県知事 許可（般）第60650号', '建設業許可：埼玉県知事 許可（般-8）第60650号')
cc = cc.replace('宅地建物取引業者免許：埼玉県知事 (2) 第22198号', '宅地建物取引業者免許：埼玉県知事 (3) 第22198号')

with open('src/components/CompanyInfoModal.jsx', 'w', encoding='utf-8') as f:
    f.write(cc)

print("Updated Footer.jsx and CompanyInfoModal.jsx successfully!")
