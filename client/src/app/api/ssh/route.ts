// src/app/api/ssh/route.ts
import { NextResponse } from 'next/server';
import type { RequestProps } from 'next/server';

export async function POST(request: RequestProps) {
  try {
    const { action } = await request.json();
    
    // 验证请求来源
    const isValidAction = ['start', 'stop'].includes(action as string);
    if (!isValidAction) {
      return NextResponse.json({
        status: 'error',
        message: 'Invalid action'
      }, { status: 400 });
    }

    // 模拟 SSH 控制操作
    const response = await simulateSSHControl(action as 'start' | 'stop');
    
    return NextResponse.json({
      status: response.status,
      message: response.message,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('SSH API error:', error);
    return NextResponse.json({
      status: 'error',
      message: 'Internal server error'
    }, { status: 500 });
  }
}

async function simulateSSHControl(action: 'start' | 'stop'): Promise<{ status: string; message: string }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: action === 'start' ? 'running' : 'stopped',
        message: `${action === 'start' ? 'Starting' : 'Stopping'} SSH service completed successfully`
      });
    }, 800);
  });
}
