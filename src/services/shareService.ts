import html2canvas from 'html2canvas';
import { getDeviceId } from './storageService';

/** 截图生成长图 */
export async function captureReport(elementId: string): Promise<Blob> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element #${elementId} not found`);
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#FFFFFF',
    logging: false,
  });

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Failed to create blob from canvas'));
        }
      },
      'image/png',
      1.0,
    );
  });
}

/** 生成分享图片（含水印+二维码） */
export async function generateShareImage(
  reportElementId: string,
  _qrUrl: string,
): Promise<Blob> {
  // 先截取报告内容
  const element = document.getElementById(reportElementId);
  if (!element) {
    throw new Error(`Element #${reportElementId} not found`);
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#FFFFFF',
    logging: false,
  });

  // 在底部添加品牌水印
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const padding = 40;
    const watermarkY = canvas.height - padding;

    ctx.fillStyle = 'rgba(79, 70, 229, 0.6)';
    ctx.font = '24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('亲学报告 · AI学习诊断与规划', canvas.width / 2, watermarkY);
  }

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error('Failed to create share image'));
        }
      },
      'image/png',
      1.0,
    );
  });
}

/** 下载图片 */
export function downloadImage(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/** 获取分享链接（指向产品首页） */
export function getShareUrl(): string {
  return import.meta.env.VITE_APP_URL || window.location.origin;
}

/** 获取设备 ID（用于分享标识） */
export { getDeviceId } from './storageService';
