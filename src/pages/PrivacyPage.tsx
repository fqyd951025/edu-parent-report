import React from 'react';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';

/** 隐私政策页 */
export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white px-6 py-8">
      <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>
        隐私政策
      </Typography>
      <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block', mb: 4 }}>
        最后更新：2025年7月
      </Typography>

      <div className="space-y-6 text-sm text-gray-600 leading-relaxed">
        <section>
          <Typography variant="body1" fontWeight={600} sx={{ mb: 1, color: '#1F2937' }}>
            一、信息收集
          </Typography>
          <p>
            亲学报告仅收集您主动提供的孩子学习相关信息，包括：孩子昵称、年级、
            各科成绩自评和学习习惯问卷答案。我们不收集真实姓名、身份证号等敏感个人信息。
          </p>
        </section>

        <Divider />

        <section>
          <Typography variant="body1" fontWeight={600} sx={{ mb: 1, color: '#1F2937' }}>
            二、信息使用
          </Typography>
          <p>
            您提供的信息仅用于生成个性化学习诊断报告和每周学习计划。AI分析结果仅供参考，
            不构成专业教育评估或医疗建议。
          </p>
        </section>

        <Divider />

        <section>
          <Typography variant="body1" fontWeight={600} sx={{ mb: 1, color: '#1F2937' }}>
            三、数据存储
          </Typography>
          <p>
            所有数据存储在您的浏览器本地（localStorage），不会上传到远程服务器。
            清除浏览器数据将导致所有报告数据丢失。建议定期截图保存重要报告。
          </p>
        </section>

        <Divider />

        <section>
          <Typography variant="body1" fontWeight={600} sx={{ mb: 1, color: '#1F2937' }}>
            四、AI 服务
          </Typography>
          <p>
            诊断报告由 AI 大模型生成，您的输入数据将发送至 AI 服务提供商进行分析。
            数据传输采用加密连接，服务商将按照其隐私政策处理数据。我们不会存储您的 AI 请求记录。
          </p>
        </section>

        <Divider />

        <section>
          <Typography variant="body1" fontWeight={600} sx={{ mb: 1, color: '#1F2937' }}>
            五、信息分享
          </Typography>
          <p>
            我们不会将您的个人信息分享给任何第三方。您主动生成的分享图片和二维码由您自行控制传播范围。
          </p>
        </section>

        <Divider />

        <section>
          <Typography variant="body1" fontWeight={600} sx={{ mb: 1, color: '#1F2937' }}>
            六、儿童保护
          </Typography>
          <p>
            本产品面向家长使用，不直接面向未成年人收集信息。所有数据由家长主动输入和管理，
            我们严格遵守儿童个人信息保护相关法律法规。
          </p>
        </section>

        <Divider />

        <section>
          <Typography variant="body1" fontWeight={600} sx={{ mb: 1, color: '#1F2937' }}>
            七、联系我们
          </Typography>
          <p>
            如您对本隐私政策有任何疑问，请通过产品内的反馈渠道联系我们。
          </p>
        </section>
      </div>
    </div>
  );
};
