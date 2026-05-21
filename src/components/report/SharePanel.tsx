import React, { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import ShareIcon from '@mui/icons-material/Share';
import DownloadIcon from '@mui/icons-material/Download';
import { QRCodeSVG } from 'qrcode.react';
import { generateShareImage, downloadImage, getShareUrl } from '../../services/shareService';
import type { DiagnosticReport } from '../../types';

interface SharePanelProps {
  report: DiagnosticReport;
}

/** 分享面板（截图+二维码） */
export const SharePanel: React.FC<SharePanelProps> = ({ report }) => {
  const [open, setOpen] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const shareUrl = getShareUrl();

  const handleShare = async () => {
    setIsCapturing(true);
    try {
      const blob = await generateShareImage('report-content', shareUrl);
      const filename = `亲学报告_${report.overallLevel}_${new Date().toLocaleDateString('zh-CN')}.png`;
      downloadImage(blob, filename);
    } catch (err) {
      console.error('Share failed:', err);
    } finally {
      setIsCapturing(false);
    }
  };

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<ShareIcon />}
        onClick={() => setOpen(true)}
        fullWidth
        sx={{
          borderColor: '#4F46E5',
          color: '#4F46E5',
          '&:hover': {
            borderColor: '#4338CA',
            backgroundColor: '#EEF2FF',
          },
        }}
      >
        分享报告
      </Button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: { borderRadius: '20px', mx: 2, width: 'calc(100% - 32px)', maxWidth: '400px' },
        }}
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="text-lg font-semibold">分享报告</span>
          <IconButton onClick={() => setOpen(false)} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pb: 3 }}>
          <div className="flex flex-col items-center gap-4">
            {/* 二维码 */}
            <div className="bg-white p-4 rounded-xl border border-gray-200">
              <QRCodeSVG
                value={shareUrl}
                size={160}
                level="M"
                includeMargin={false}
              />
            </div>
            <p className="text-sm text-gray-500 text-center">
              扫描二维码查看亲学报告
            </p>

            {/* 下载按钮 */}
            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={handleShare}
              disabled={isCapturing}
              fullWidth
              sx={{
                backgroundColor: '#4F46E5',
                '&:hover': { backgroundColor: '#4338CA' },
              }}
            >
              {isCapturing ? '正在生成图片...' : '下载报告图片'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
